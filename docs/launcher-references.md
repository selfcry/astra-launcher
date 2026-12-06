# Исследование референсов

Проверены точечные исходные модули, README и тесты; это не полный аудит трёх проектов.

## Зафиксированные версии

- HMCL: `cc66762` — https://github.com/HMCL-dev/HMCL
- PrismLauncher: `a1e0df8` — https://github.com/PrismLauncher/PrismLauncher
- FoldCraftLauncher: `c055a6d` — https://github.com/FCL-Team/FoldCraftLauncher

Исходники для чтения находятся в `/tmp/astra-launcher-references.myfeDQ`. Временная папка может быть очищена системой.

## HMCL

`HMCLCore/src/main/java/org/jackhuang/hmcl/task/FileDownloadTask.java`: временный файл, инкрементальный digest, проверка целостности перед переносом в целевой путь, кэширование проверенного содержимого. В Astra загрузчик Minecraft пока зависит от стороннего SDK, который пишет непосредственно в целевой файл; эту часть следует заменить или адаптировать перед полноценной отменой/докачкой.

`HMCLCore/src/main/java/org/jackhuang/hmcl/game/JavaVersionConstraint.java`: совместимость определяется не только major Java из Minecraft JSON; нужны ограничения загрузчика и платформы. Для пользовательской Java в Astra пока нет полноценной проверки этих ограничений.

`HMCLCore/src/main/java/org/jackhuang/hmcl/addon/repository/CurseForgeRemoteAddonRepository.java`: отдельная конфигурация ключа API и заголовок X-API-KEY. Чужой ключ не переносился. CurseForge в Astra ещё не подключён.

## PrismLauncher

`launcher/java/JavaChecker.cpp`: отдельный проверочный процесс Java, таймаут 15 секунд, сбор версии, поставщика и реальной архитектуры. Рекомендация: проверять установленную и выбранную вручную Java до скачивания больших игровых файлов.

`launcher/modplatform/modrinth/ModrinthAPI.cpp`: структурированные facets по загрузчику, версиям Minecraft, типу ресурса; отдельные запросы текущих/новых версий файлов по хэшу. В Astra поиск пока фильтруется по типу ресурса, а совместимость — при выборе устанавливаемой версии; расширить фильтрацию поиска и добавить обновления по хэшам.

## FoldCraftLauncher

README: Android-лаунчер, использующий HMCL-derived core и Android JVM/rendering backend. Мобильный рендерер не подходит непосредственно для desktop Astra.

`FCL/src/test/java/com/tungsten/fclcore/mod/multimc/MultiMCLaunchArgsTest.java`: регрессия смешения legacy minecraftArguments и новых arguments.game после импорта MultiMC/NeoForge. Стандартные аргументы не должны дублироваться.

`FCL/src/test/java/com/tungsten/fcl/game/FCLGameLauncherTest.java`: точечные преобразования конфигурации сохраняют остальные настройки, проверяются отдельными тестами.

## Уже применено в Astra

- Независимая Rust-проверка повторяющихся стандартных аргументов перед запуском CLI и desktop.
- Регрессионный тест для дублирующегося --gameDir и допустимых loader-specific аргументов.

Остальное выше — подтверждённые находки и задачи дальнейшей разработки, не готовые функции Astra. Фрагменты исходного кода этих проектов в Astra не копировались. В исходниках присутствуют GPL-уведомления; при будущем переносе кода требуется отдельно учитывать условия конкретных файлов.
