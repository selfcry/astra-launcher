const host = document.querySelector("#screen"),
  notice = document.querySelector("#notice");
const invoke = (command, args = {}) =>
  window.__TAURI_INTERNALS__
    ? window.__TAURI_INTERNALS__.invoke(command, args)
    : Promise.reject(
        Error(
          "Откройте desktop-приложение Astra для доступа к игровым файлам.",
        ),
      );
let profiles = [],
  active = localStorage.getItem("astra-profile"),
  route = "home",
  lastError = "",
  busy = false,
  info = {},
  operation = {};
const nav = {
  Главная: "home",
  Профили: "profiles",
  "Моды и сборки": "mod",
  Ресурспаки: "resourcepack",
  Шейдеры: "shader",
  Аккаунты: "accounts",
  Новости: "news",
  Настройки: "settings",
  Загрузки: "downloads",
};
function message(e) {
  notice.textContent = String(e);
  notice.hidden = false;
}
notice.onclick = () => (notice.hidden = true);
function el(tag, text, cls) {
  const node = document.createElement(tag);
  if (text !== undefined) node.textContent = text;
  if (cls) node.className = cls;
  return node;
}
function button(text, fn) {
  const b = el("button", text);
  b.type = "button";
  b.onclick = async () => {
    b.disabled = true;
    try {
      await fn();
    } catch (e) {
      message(e);
    } finally {
      b.disabled = false;
    }
  };
  return b;
}
function selected() {
  return profiles.find((p) => p.id === active) || null;
}
function select(p) {
  active = p.id;
  localStorage.setItem("astra-profile", active);
}
function area() {
  return host.querySelector('[data-name="Рабочая область"]');
}
function textAt(name, text, index = 0) {
  const n = host.querySelector(`[data-name="${name}"]`);
  if (n) {
    const p = n.querySelectorAll("p")[index];
    if (p) p.textContent = text;
  }
}
function fit() {
  const scale = Math.min(innerWidth / 1440, innerHeight / 900);
  Object.assign(host.style, {
    width: "1440px",
    height: "900px",
    transform: `scale(${scale})`,
    transformOrigin: "top left",
  });
}
addEventListener("resize", fit);
function panel(title, description) {
  const a = area();
  a.replaceChildren();
  const p = el("section", undefined, "live-catalog");
  p.append(el("h1", title));
  if (description) p.append(el("p", description));
  a.append(p);
  return p;
}
function empty(p, text) {
  p.append(el("p", text, "empty-state"));
}
function render() {
  host.innerHTML =
    window.ASTRA_SCREENS[
      route === "home"
        ? localStorage.getItem("astra-theme") === "light"
          ? 15
          : 13
        : 16
    ];
  fit();
  const titlebar = host.querySelector('[data-name="Панель окна"]');
  if (titlebar)
    titlebar.onmousedown = (e) => {
      if (e.button === 0 && !e.target.closest('[role="button"]'))
        invoke("window_action", { action: "drag" }).catch(message);
    };
  const menu = host.querySelector('[data-name="Меню"]');
  if (menu) {
    for (const [label, target] of Object.entries(nav)) {
      const node = [...menu.children].find((n) => n.dataset.name === label);
      if (node) {
        node.dataset.active = String(target === route);
        node.setAttribute("role", "button");
        node.tabIndex = 0;
        node.onclick = () => go(target);
        node.onkeydown = (e) => {
          if (e.key === "Enter") {
            go(target);
          }
        };
      }
    }
  }
  for (const p of host.querySelectorAll("p")) {
    if (p.textContent.startsWith("Astra 1."))
      p.textContent = `Astra ${info.version || "—"}`;
    if (p.textContent === "Искатель")
      p.textContent = selected()?.nickname || "Нет аккаунта";
  }
  const account = host.querySelector('[data-name="Сменить аккаунт"]');
  if (account) {
    account.onclick = () => go("accounts");
    account.setAttribute("role", "button");
  }
  for (const action of ["min", "max", "close"]) {
    const node = host.querySelector(
      `[data-name="Управление окном · ${action}"]`,
    );
    if (node) {
      node.setAttribute("role", "button");
      node.setAttribute(
        "aria-label",
        { min: "Свернуть окно", max: "Развернуть окно", close: "Закрыть окно" }[
          action
        ],
      );
      node.tabIndex = 0;
      node.onclick = () => invoke("window_action", { action }).catch(message);
    }
  }
  if (route === "home") renderHome();
  else if (route === "profiles") renderProfiles();
  else if (["mod", "resourcepack", "shader"].includes(route))
    renderCatalog(route);
  else if (route === "accounts") renderAccounts();
  else if (route === "settings") renderSettings();
  else if (route === "downloads") renderDownload();
  else if (route === "error") renderError();
  else {
    const p = panel("Новости");
    empty(p, "Источник новостей ещё не подключён. Публикаций нет.");
  }
}
function go(next) {
  route = next;
  render();
}
function renderHome() {
  const p = selected();
  const card = host.querySelector('[data-name="Карточка / Активный профиль"]');
  if (card) {
    card.replaceChildren();
    card.append(
      el("h3", p?.name || "Создай свой первый профиль"),
      el(
        "p",
        p
          ? `Minecraft ${p.version} · ${p.loader}`
          : "Установленных профилей нет",
      ),
    );
    if (p) card.append(el("p", `RAM ${p.ram} МБ · подсчёт модов…`));
  }
  if (p)
    invoke("installed_files", { profile: p, kind: "mod" })
      .then((files) => {
        if (route === "home" && card.isConnected)
          card.lastChild.textContent = `RAM ${p.ram} МБ · ${files.filter((f) => f.endsWith(".jar")).length} модов`;
      })
      .catch((e) => {
        if (card?.isConnected)
          card.lastChild.textContent = `RAM ${p.ram} МБ · список модов недоступен`;
      });
  for (const n of host.querySelectorAll('[data-name="Кнопка / Вторичная"]')) {
    const t = n.textContent.trim();
    n.replaceChildren(
      button(
        t,
        t === "Настроить" ? () => editProfile(p) : () => go("profiles"),
      ),
    );
  }
  const launch = host.querySelector('[data-name="Кнопка / Запуск"]');
  if (launch) {
    launch.replaceChildren(
      button(
        p ? "Открыть портал" : "Создать профиль",
        p ? startGame : () => editProfile(),
      ),
    );
  }
  textAt(
    "Состояние игры",
    busy ? "Выполняется операция" : p ? "Профиль выбран" : "Выберите профиль",
    1,
  );
  const skin = host.querySelector('[data-name="Состояние игры"]');
  if (skin?.lastChild)
    skin.lastChild.textContent = p
      ? `Офлайн: ${p.nickname}`
      : "Аккаунт не выбран";
}
function renderProfiles() {
  const p = panel("Профили", `${profiles.length} профилей на этом устройстве`);
  p.append(button("Создать профиль", () => editProfile()));
  if (!profiles.length)
    empty(p, "Пока нет профилей. Создайте первый, чтобы установить Minecraft.");
  for (const item of profiles) {
    const card = el("article");
    card.append(
      el("h3", item.name),
      el(
        "p",
        `${item.version} · ${item.loader} · RAM ${item.ram} МБ · ${item.nickname}`,
      ),
      button(item.id === active ? "Выбран" : "Выбрать", () => {
        select(item);
        render();
      }),
      button("Настроить", () => editProfile(item)),
      button("Копировать настройки", () =>
        editProfile({ ...item, id: null, name: `${item.name} — копия` }),
      ),
      button("Резервные копии", () => renderBackups(item)),
      button("Играть", () => {
        select(item);
        return startGame();
      }),
    );
    p.append(card);
  }
}
function renderBackups(profile) {
  const p = panel(
    `Резервные копии · ${profile.name}`,
    "Копия игровой папки: миры, настройки, моды и скриншоты. Закройте Minecraft перед операцией.",
  );
  const list = el("div");
  const refresh = async () => {
    const records = await invoke("list_backups", { profile });
    list.replaceChildren();
    if (!records.length) empty(list, "Резервных копий пока нет.");
    for (const backup of records) {
      const row = el("article");
      row.append(
        el("h3", new Date(backup.created * 1000).toLocaleString("ru-RU")),
        button("Восстановить", async () => {
          const d = el("dialog"),
            f = el("form");
          d.append(f);
          f.append(
            el("h2", "Восстановить игровую папку?"),
            el(
              "p",
              "Текущее состояние будет сохранено отдельной копией. Затем вернём файлы из выбранной копии.",
            ),
          );
          f.append(
            button("Отмена", () => {
              d.close();
              d.remove();
            }),
            button("Восстановить копию", async () => {
              message(
                await invoke("restore_backup", { profile, id: backup.id }),
              );
              d.close();
              d.remove();
              await refresh();
            }),
          );
          d.addEventListener("cancel", () => d.remove());
          document.body.append(d);
          d.showModal();
        }),
      );
      list.append(row);
    }
  };
  p.append(
    button("Создать резервную копию", async () => {
      message(await invoke("create_backup", { profile }));
      await refresh();
    }),
    button("Назад к профилям", () => go("profiles")),
    list,
  );
  refresh().catch(message);
}
function field(form, name, label, value, type = "text") {
  const l = el("label", label);
  const input = el("input");
  Object.assign(input, { name, type, value: value ?? "" });
  l.append(input);
  form.append(l);
  return input;
}
function editProfile(profile) {
  return new Promise((resolve) => {
    const p = profile || {
      name: "Новый профиль",
      version: "",
      nickname: "",
      ram: 2048,
      java: "",
      loader: "vanilla",
    };
    const d = el("dialog"),
      f = el("form");
    d.append(f);
    d.addEventListener("cancel", () => {
      d.remove();
      resolve();
    });
    f.append(el("h2", "Настройки профиля"));
    for (const [name, label] of [
      ["name", "Название"],
      ["version", "Minecraft"],
      ["nickname", "Офлайн-ник"],
      ["java", "Java (пусто — скачать автоматически)"],
      ["ram", "RAM, МБ"],
    ]) {
      const i = field(
        f,
        name,
        label,
        p[name],
        name === "ram" ? "number" : "text",
      );
      if (name !== "java") i.required = true;
      if (name === "ram") {
        i.min = 512;
        i.max = 65536;
      }
      if (name === "nickname") {
        i.pattern = "[A-Za-z0-9_]{1,16}";
      }
    }
    const list = el("datalist");
    list.id = "mc-versions";
    d.append(list);
    f.elements.version.setAttribute("list", list.id);
    invoke("available_versions")
      .then((data) => {
        for (const v of data.versions) {
          const o = el("option");
          o.value = v.id;
          list.append(o);
        }
      })
      .catch((e) => message(`Список версий недоступен: ${e}`));
    const loader = el("select");
    loader.name = "loader";
    for (const v of ["vanilla", "fabric", "quilt", "forge", "neoforge"])
      loader.add(new Option(v, v));
    loader.value = p.loader;
    const label = el("label", "Загрузчик");
    label.append(loader);
    f.append(label);
    f.append(
      button("Проверить выбранную Java", async () => {
        const path = f.elements.java.value.trim();
        if (!path) {
          message("Java будет автоматически выбрана и проверена при запуске.");
          return;
        }
        const check = await invoke("inspect_java", { path, required: 8 });
        message(
          `Java ${check.version} · ${check.arch}. Проверка процесса прошла; совместимость с игрой проверяется при запуске.`,
        );
      }),
    );
    f.append(
      button("Отмена", () => {
        d.close();
        d.remove();
        resolve();
      }),
    );
    const save = el("button", "Сохранить");
    save.type = "submit";
    f.append(save);
    f.onsubmit = async (e) => {
      e.preventDefault();
      save.disabled = true;
      try {
        const next = {
          id: p.id || `profile-${Date.now()}`,
          loader: loader.value,
        };
        for (const key of ["name", "version", "nickname", "java"])
          next[key] = f.elements[key].value.trim();
        next.ram = Number(f.elements.ram.value);
        const data = profiles.filter((x) => x.id !== next.id).concat(next);
        await invoke("save_profiles", { profiles: data });
        profiles = data;
        select(next);
        d.close();
        d.remove();
        render();
        resolve();
      } catch (e) {
        message(e);
      } finally {
        save.disabled = false;
      }
    };
    document.body.append(d);
    d.showModal();
  });
}
function renderAccounts() {
  const p = panel("Аккаунты", "Локальные аккаунты ваших профилей");
  const names = [...new Set(profiles.map((x) => x.nickname))];
  if (!names.length)
    empty(p, "Аккаунтов нет. Укажите офлайн-ник при создании профиля.");
  for (const name of names) {
    const c = el("article");
    c.append(
      el("h3", name),
      el("p", "Офлайн"),
      button("Выбрать", () => {
        select(profiles.find((x) => x.nickname === name));
        go("home");
      }),
    );
    p.append(c);
  }
  const b = button("Войти через Microsoft", () => {});
  b.disabled = true;
  b.title = "Microsoft OAuth пока не подключён";
  p.append(b);
}
function renderSettings() {
  const p = panel(
    "Настройки",
    `${info.os || "Не удалось определить ОС"} · ${info.arch || "—"} · Astra ${info.version || "—"}`,
  );
  if (info.total_memory > 0)
    p.append(
      el(
        "p",
        `Оперативная память: ${(info.total_memory / 1073741824).toFixed(1)} ГБ всего · ${(info.available_memory / 1073741824).toFixed(1)} ГБ доступно сейчас`,
      ),
    );
  p.append(
    button("Светлая тема", () => {
      localStorage.setItem("astra-theme", "light");
      go("home");
    }),
    button("Тёмная тема", () => {
      localStorage.setItem("astra-theme", "dark");
      go("home");
    }),
  );
  empty(
    p,
    "Java и память настраиваются отдельно для каждого профиля. Облако, обновления и аналитика пока не подключены.",
  );
}
function renderDownload() {
  const p = panel("Загрузки");
  const content = el("div");
  content.id = "live-progress";
  p.append(content);
  paintProgress();
}
function paintProgress() {
  const target = document.querySelector("#live-progress");
  if (!target) return;
  target.replaceChildren();
  if (!operation.active) {
    target.append(el("p", operation.error || "Активных загрузок нет"));
    return;
  }
  target.append(
    el("h2", operation.stage || "Подготовка"),
    el("p", operation.file || "Ожидаем информацию о файле"),
  );
  const mb = (n) => (n / 1048576).toFixed(2) + " МБ";
  target.append(
    el(
      "p",
      `Получено для текущего файла: ${mb(operation.received || 0)}${operation.total ? " / " + mb(operation.total) : ""}`,
    ),
  );
  if (operation.total) {
    const bar = el("progress");
    bar.max = operation.total;
    bar.value = operation.received;
    target.append(bar);
  }
  target.append(
    el("p", `Скорость текущего файла: ${mb(operation.speed || 0)}/с`),
    el(
      "p",
      `Скачано файлов: ${operation.finished || 0} · проверено по кэшу: ${operation.skipped || 0}`,
    ),
  );
  if (operation.total && operation.speed > 0)
    target.append(
      el(
        "p",
        `Для текущего файла осталось ≈ ${Math.max(0, Math.ceil((operation.total - operation.received) / operation.speed))} сек`,
      ),
    );
}
function renderError() {
  const p = panel("Не удалось запустить Minecraft", lastError);
  p.append(
    button("Повторить", startGame),
    button("Показать лог", async () => {
      const log = await invoke("read_log");
      const pre = el("pre", log);
      p.append(pre);
    }),
  );
}
async function startGame() {
  if (busy) {
    message("Операция уже выполняется");
    return;
  }
  const p = selected();
  if (!p) {
    await editProfile();
    return;
  }
  busy = true;
  try {
    go("downloads");
    const version = await invoke("install_game", {
      version: p.version,
      loader: p.loader,
    });
    operation = { active: true, stage: "Подготовка Java и запуск Minecraft" };
    paintProgress();
    await invoke("play_game", { profile: { ...p, version } });
    go("home");
  } catch (e) {
    lastError = String(e);
    go("error");
  } finally {
    busy = false;
  }
}
async function renderCatalog(kind) {
  const p = panel(
    { mod: "Моды и сборки", resourcepack: "Ресурспаки", shader: "Шейдеры" }[
      kind
    ],
    "Modrinth · реальные результаты API",
  );
  const form = el("form"),
    query = el("input");
  query.placeholder = "Поиск";
  const search = el("button", "Найти");
  form.append(query, search);
  p.append(form);
  const results = el("div");
  p.append(results);
  if (kind === "mod")
    p.insertBefore(
      button("История обновлений", async () => {
        const profile = selected();
        if (!profile) {
          await editProfile();
          return;
        }
        const records = await invoke("mod_history", { profile });
        results.replaceChildren();
        if (!records.length)
          empty(results, "Обновлений с резервными копиями пока нет.");
        for (const record of records) {
          const row = el("article");
          row.append(
            el("h3", record.update.filename),
            el(
              "p",
              record.restored
                ? "Предыдущая версия уже восстановлена"
                : `Сохранена версия ${record.update.current}`,
            ),
          );
          if (!record.restored)
            row.append(
              button("Вернуть предыдущую версию", async () => {
                await invoke("restore_mod_update", { profile, id: record.id });
                row.replaceChildren(
                  el("h3", record.update.filename),
                  el("p", "Версия восстановлена."),
                );
              }),
            );
          results.append(row);
        }
      }),
      results,
    );
  if (kind === "mod")
    p.insertBefore(
      button("Проверить обновления модов", async () => {
        const profile = selected();
        if (!profile) {
          await editProfile();
          return;
        }
        results.textContent = "Считаем хэши файлов и проверяем Modrinth…";
        const updates = await invoke("check_mod_updates", { profile });
        results.replaceChildren();
        if (!updates.length)
          empty(
            results,
            "Совместимых стабильных обновлений для распознанных Modrinth-модов не найдено. Неизвестные сервису файлы пропускаются.",
          );
        for (const update of updates) {
          const row = el("article");
          row.append(
            el("h3", update.filename),
            el("p", `Установлена версия ${update.current}`),
            button("Установить обновление", async () => {
              message(await invoke("apply_mod_update", { profile, update }));
              row.replaceChildren(
                el("h3", update.next_filename),
                el("p", "Обновлено. Предыдущий файл сохранён."),
              );
            }),
          );
          results.append(row);
        }
      }),
      results,
    );
  const showInstalled = async () => {
    const profile = selected();
    if (!profile) {
      await editProfile();
      return;
    }
    results.textContent = "Читаем файлы профиля…";
    const files = await invoke("installed_files", { profile, kind });
    results.replaceChildren();
    if (!files.length)
      empty(results, "В этом профиле пока нет установленных файлов.");
    for (const filename of files.filter(
      (f) => !f.endsWith(".pending") && !f.endsWith(".backup"),
    )) {
      const row = el("article");
      row.append(el("h3", filename));
      if (
        kind === "mod" &&
        (filename.endsWith(".jar") || filename.endsWith(".jar.disabled"))
      )
        row.append(
          button(
            filename.endsWith(".disabled") ? "Включить" : "Выключить",
            async () => {
              await invoke("toggle_mod", { profile, filename });
              await showInstalled();
            },
          ),
        );
      results.append(row);
    }
  };
  p.insertBefore(button("Установленные файлы", showInstalled), results);
  const run = async () => {
    search.disabled = true;
    results.textContent = "Загружаем каталог…";
    try {
      const current = selected();
      const data = await invoke("search_catalog", {
        query: query.value,
        kind,
        gameVersion: current?.version || null,
        loader: current?.loader || null,
      });
      if (!p.isConnected) return;
      results.replaceChildren();
      const hits = data.hits || [];
      if (!hits.length) empty(results, "Ничего не найдено");
      for (const hit of hits) {
        const card = el("article");
        card.append(
          el("h3", hit.title),
          el("p", hit.description),
          el(
            "p",
            `${hit.author} · ${Number(hit.downloads).toLocaleString("ru-RU")} скачиваний`,
          ),
          button("Установить", async () => {
            const profile = selected();
            if (!profile) {
              await editProfile();
              return;
            }
            if (kind === "mod" && profile.loader === "vanilla")
              throw Error(
                "Для модов выберите профиль Fabric, Quilt, Forge или NeoForge",
              );
            message(
              await invoke("install_catalog", {
                profile,
                project: hit.project_id,
                gameVersion: profile.version,
                loader:
                  kind === "resourcepack"
                    ? "minecraft"
                    : kind === "shader"
                      ? "iris"
                      : profile.loader,
                kind,
                versionId: null,
              }),
            );
          }),
        );
        results.append(card);
      }
    } catch (e) {
      results.textContent = `Каталог недоступен: ${e}`;
      results.append(button("Повторить", run));
    } finally {
      search.disabled = false;
    }
  };
  form.onsubmit = (e) => {
    e.preventDefault();
    run();
  };
  await run();
}
async function init() {
  try {
    [profiles, info] = await Promise.all([
      invoke("list_profiles"),
      invoke("app_info"),
    ]);
    if (!selected() && profiles.length) select(profiles[0]);
  } catch (e) {
    message(e);
  }
  render();
}
setInterval(async () => {
  if (!window.__TAURI_INTERNALS__ || route !== "downloads") return;
  try {
    operation = await invoke("operation_status");
    paintProgress();
  } catch (e) {
    message(e);
  }
}, 500);
init();
