use mc_launcher_core::progress::ProgressEvent;
use serde::Serialize;
use std::sync::Mutex;
use std::time::Instant;
#[derive(Clone, Serialize, Default)]
pub struct Snapshot {
    pub active: bool,
    pub stage: String,
    pub file: String,
    pub received: u64,
    pub total: Option<u64>,
    pub speed: f64,
    pub finished: u64,
    pub skipped: u64,
    pub error: Option<String>,
}
static CURRENT: Mutex<Option<(Snapshot, Instant)>> = Mutex::new(None);
pub struct Guard(bool);
impl Guard {
    pub fn start(stage: &str) -> Result<Self, String> {
        start(stage)?;
        Ok(Self(true))
    }
    pub fn finish(mut self, error: Option<String>) {
        end(error);
        self.0 = false;
    }
}
impl Drop for Guard {
    fn drop(&mut self) {
        if self.0 {
            end(Some("Операция прервана до завершения".into()));
        }
    }
}
pub fn start(stage: &str) -> Result<(), String> {
    let mut state = CURRENT.lock().map_err(|e| e.to_string())?;
    if state.as_ref().is_some_and(|(s, _)| s.active) {
        return Err("Другая операция уже выполняется".into());
    }
    *state = Some((
        Snapshot {
            active: true,
            stage: stage.into(),
            ..Default::default()
        },
        Instant::now(),
    ));
    Ok(())
}
pub fn stage(value: &str) {
    if let Ok(mut state) = CURRENT.lock() {
        if let Some((s, _)) = state.as_mut() {
            s.stage = value.into();
            s.file.clear();
            s.received = 0;
            s.total = None;
            s.speed = 0.;
        }
    }
}
pub fn end(error: Option<String>) {
    if let Ok(mut state) = CURRENT.lock() {
        if let Some((s, _)) = state.as_mut() {
            s.active = false;
            s.stage = if error.is_some() {
                "Ошибка"
            } else {
                "Завершено"
            }
            .into();
            s.error = error;
        }
    }
}
pub fn report(event: ProgressEvent) {
    if let Ok(mut state) = CURRENT.lock() {
        if let Some((s, time)) = state.as_mut() {
            match event {
                ProgressEvent::StageStarted { stage } => s.stage = format!("{stage:?}"),
                ProgressEvent::TaskStarted { label, path } => {
                    s.file = path.to_string_lossy().into_owned();
                    s.stage = label;
                    s.received = 0;
                    s.total = None;
                    s.speed = 0.;
                    *time = Instant::now();
                }
                ProgressEvent::BytesReceived {
                    received, total, ..
                } => {
                    s.received = received;
                    s.total = total;
                    s.speed = received as f64 / time.elapsed().as_secs_f64().max(0.001);
                }
                ProgressEvent::TaskFinished { .. } => s.finished += 1,
                ProgressEvent::TaskSkipped { .. } => s.skipped += 1,
            }
        }
    }
}
#[tauri::command]
pub fn operation_status() -> Result<Snapshot, String> {
    let guard = CURRENT.lock().map_err(|e| e.to_string())?;
    let Some((s, time)) = guard.as_ref() else {
        return Ok(Snapshot::default());
    };
    let mut snapshot = s.clone();
    if s.active && !s.file.is_empty() {
        if let Ok(metadata) = std::fs::metadata(&s.file) {
            snapshot.received = metadata.len();
            snapshot.speed = metadata.len() as f64 / time.elapsed().as_secs_f64().max(0.001);
        }
    }
    Ok(snapshot)
}
#[tauri::command]
pub fn app_info() -> serde_json::Value {
    let mut system = sysinfo::System::new();
    system.refresh_memory();
    serde_json::json!({"version":env!("CARGO_PKG_VERSION"),"os":std::env::consts::OS,"arch":std::env::consts::ARCH,"total_memory":system.total_memory(),"available_memory":system.available_memory()})
}

#[cfg(test)]
mod tests {
    #[test]
    fn tracks_real_tasks_and_blocks_duplicate_operations() {
        super::start("Проверка").unwrap();
        assert!(super::start("Повтор").is_err());
        super::report(super::ProgressEvent::TaskSkipped {
            label: "cached".into(),
            reason: mc_launcher_core::progress::SkipReason::ChecksumMatched,
        });
        assert_eq!(super::operation_status().unwrap().skipped, 1);
        super::end(Some("network".into()));
        let state = super::operation_status().unwrap();
        assert!(!state.active);
        assert_eq!(state.error.as_deref(), Some("network"));
        {
            let _guard = super::Guard::start("Прерванная операция").unwrap();
        }
        assert!(!super::operation_status().unwrap().active);
        let guard = super::Guard::start("Завершённая операция").unwrap();
        guard.finish(None);
        assert_eq!(super::operation_status().unwrap().error, None);
    }
}
