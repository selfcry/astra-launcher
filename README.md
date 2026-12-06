# Astra Launcher

Rust/Tauri-приложение. Текущий статус — разрабатываемый прототип.

## Запуск

```sh
cargo run -p astra-desktop
```

Открытие `ui/index.html` в браузере не предоставляет доступ к Rust-командам.

CLI:

```sh
cargo run -p astra-launcher -- install 1.20.1 .astra
cargo run -p astra-launcher -- play 1.20.1 .astra Steve /absolute/path/to/java
```

Для Minecraft 1.20.1 требуется совместимая Java. Автоматическое управление Java пока не реализовано.

## Реализовано

- Установка Vanilla через mc-launcher-core.
- Подключение Fabric/Quilt через тот же установщик; runtime-проверка впереди.
- Офлайн-запуск с настраиваемым ником, Java и памятью.
- Независимые игровые папки профилей.
- Сохранение профилей и резервная копия предыдущего списка.
- Запись игрового лога и просмотр последних 256 КиБ.
- CI-проверки Windows/macOS/Linux.

## Проверки

```sh
cargo check --workspace
cargo test --workspace
cargo clippy --workspace -- -D warnings
node --check ui/app.js
```

Полный перечень требований и очередность работы: `plans/astra-launcher-plan.md`.

Microsoft-авторизация, автоматическая установка Java, Forge/NeoForge в интерфейсе, каталог модов, облако, backend, админка, локализация, подпись обновлений и установщики ещё не реализованы. Фактический запуск Minecraft проверяется отдельно от компиляции приложения.
