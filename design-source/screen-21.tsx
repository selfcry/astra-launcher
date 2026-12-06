const imgPlay = "https://www.figma.com/api/mcp/asset/2ddb5d14-b17a-4927-a90b-e87a3b1e8aeb.svg";
const img = "https://www.figma.com/api/mcp/asset/3869f0f1-9677-47bb-9620-a89f623bc8b8.svg";
const imgMin = "https://www.figma.com/api/mcp/asset/c88c8b78-f4a8-42f8-b798-d7f56761417e.svg";
const imgMax = "https://www.figma.com/api/mcp/asset/a33daa6a-6404-465c-a6d7-58cfe7a5e094.svg";
const imgClose = "https://www.figma.com/api/mcp/asset/954af991-1c96-48ca-9c6d-81ab0272b60b.svg";
const img1 = "https://www.figma.com/api/mcp/asset/9da44463-769f-4f88-b151-ac64afd15911.svg";
const imgHome = "https://www.figma.com/api/mcp/asset/257a5863-4bca-4a69-a964-2ddd10c0c80b.svg";
const imgProfiles = "https://www.figma.com/api/mcp/asset/b9df5cf8-74e6-46d9-a8e9-83c9e9d81068.svg";
const imgMods = "https://www.figma.com/api/mcp/asset/1b4d288a-3319-4614-896a-6b19b9237217.svg";
const imgPack = "https://www.figma.com/api/mcp/asset/8a6d38df-1334-4683-9d1e-14a87a1fcf31.svg";
const imgShader = "https://www.figma.com/api/mcp/asset/7ee9d8bf-a462-4fb3-85ac-d14acda249f1.svg";
const imgAccount = "https://www.figma.com/api/mcp/asset/974b792e-c1d2-4afc-a344-97665b39daa3.svg";
const imgNews = "https://www.figma.com/api/mcp/asset/638ed40e-b07d-4a8c-a1d3-6df1d78889cb.svg";
const imgSettings = "https://www.figma.com/api/mcp/asset/dfcf7a6d-6b10-49f5-be91-2c467898fa92.svg";
const imgDownload = "https://www.figma.com/api/mcp/asset/3db360b9-f6f2-4321-8ded-5e13cbd1e473.svg";
const imgMenu = "https://www.figma.com/api/mcp/asset/9b592d44-4d6b-4877-a172-3e6838a06437.svg";
const imgDown = "https://www.figma.com/api/mcp/asset/b90e6f3e-3090-4325-af97-56b90bd9023b.svg";

type ComponentProps = {
  className?: string;
  propValue?: string;
  propValue1?: boolean;
  propValue2?: "Обычная";
};

function Component({ className, propValue = "Открыть портал", propValue1 = true, propValue2 = "Обычная" }: ComponentProps) {
  return (
    <div className={className || "bg-[#e8bf65] content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative rounded-[4px]"} data-node-id="15:45">
      {propValue1 && (
        <div className="relative shrink-0 size-[20px]" data-node-id="15:46" data-name="Иконка · play">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlay} />
        </div>
      )}
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#111713] text-[16px] whitespace-nowrap" data-node-id="15:48">
        {propValue}
      </p>
    </div>
  );
}

type Component1Props = {
  className?: string;
  propValue?: string;
};

function Component1({ className, propValue = "Настроить" }: Component1Props) {
  return (
    <div className={className || "bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px]"} data-node-id="15:63" data-name="Кнопка / Вторичная">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:64">
        {propValue}
      </p>
    </div>
  );
}

export default function Component09() {
  return (
    <div className="bg-[#111713] content-stretch flex flex-col items-start relative size-full" data-node-id="15:21" data-name="09 · Настройки">
      <div className="bg-[#0d120f] content-stretch flex gap-[10px] h-[40px] items-center overflow-clip pl-[20px] relative shrink-0 w-[1440px]" data-node-id="15:1256" data-name="Панель окна">
        <div className="relative shrink-0 size-[14px]" data-node-id="15:1257" data-name="Золотая звезда">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1258">
          ASTRA LAUNCHER
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1259" data-name="Свободное пространство" />
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:1260" data-name="Управление окном · min">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:1261" data-name="Иконка · min">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMin} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:1263" data-name="Управление окном · max">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:1264" data-name="Иконка · max">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMax} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:1266" data-name="Управление окном · close">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:1267" data-name="Иконка · close">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-node-id="15:1269" data-name="Область приложения">
        <div className="bg-[#111713] content-stretch flex flex-col gap-[8px] h-full items-start overflow-clip p-[20px] relative shrink-0 w-[224px]" data-node-id="15:1270" data-name="Меню">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip pb-[30px] pt-[12px] relative shrink-0" data-node-id="15:1271" data-name="Бренд">
            <div className="relative shrink-0 size-[28px]" data-node-id="15:1272" data-name="Золотая звезда">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
            <p className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[#f4f1e7] text-[27px] whitespace-nowrap" data-node-id="15:1273">
              ASTRA
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1274" data-name="Главная">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1275" data-name="Иконка · home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1277">
              Главная
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1278" data-name="Профили">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1279" data-name="Иконка · profiles">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfiles} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1281">
              Профили
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1282" data-name="Моды и сборки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1283" data-name="Иконка · mods">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMods} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1285">
              Моды и сборки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1286" data-name="Ресурспаки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1287" data-name="Иконка · pack">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1289">
              Ресурспаки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1290" data-name="Шейдеры">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1291" data-name="Иконка · shader">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShader} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1293">
              Шейдеры
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1294" data-name="Аккаунты">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1295" data-name="Иконка · account">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAccount} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1297">
              Аккаунты
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1298" data-name="Новости">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1299" data-name="Иконка · news">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNews} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1301">
              Новости
            </p>
          </div>
          <div className="bg-[#2b3023] content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1302" data-name="Настройки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1303" data-name="Иконка · settings">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[13px] whitespace-nowrap" data-node-id="15:1305">
              Настройки
            </p>
          </div>
          <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:1306" data-name="Гибкая высота" />
          <div className="content-stretch flex gap-[12px] items-start overflow-clip p-[12px] relative shrink-0 w-full" data-node-id="15:1307" data-name="Загрузки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1308" data-name="Иконка · download">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDownload} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1310">
              Загрузки
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-[163px]" data-node-id="15:1311" data-name="Версия и меню">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1312">
              Astra 1.0.4
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1313" data-name="Свободное пространство" />
            <div className="relative shrink-0 size-[18px]" data-node-id="15:1314" data-name="Иконка · menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </div>
          </div>
        </div>
        <div className="bg-[#111713] content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="15:1316" data-name="Рабочая область">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[40px] relative shrink-0 w-full" data-node-id="15:1317" data-name="Верхняя панель">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1318">
              Твой мир начинается со звезды
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1319" data-name="Свободное пространство" />
            <div className="bg-[#172019] content-stretch flex gap-[10px] items-center overflow-clip p-[8px] relative rounded-[4px] shrink-0" data-node-id="15:1320" data-name="Сменить аккаунт">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 size-[30px]" data-node-id="15:1321" data-name="Скин Стива">
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-0" data-node-id="15:1322" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-0" data-node-id="15:1323" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-0" data-node-id="15:1324" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-0" data-node-id="15:1325" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-0" data-node-id="15:1326" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-0" data-node-id="15:1327" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-0" data-node-id="15:1328" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-0" data-node-id="15:1329" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[3.75px]" data-node-id="15:1330" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-[3.75px]" data-node-id="15:1331" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-[3.75px]" data-node-id="15:1332" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-[3.75px]" data-node-id="15:1333" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-[3.75px]" data-node-id="15:1334" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-[3.75px]" data-node-id="15:1335" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-[3.75px]" data-node-id="15:1336" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[3.75px]" data-node-id="15:1337" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[7.5px]" data-node-id="15:1338" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[3.75px] size-[3.75px] top-[7.5px]" data-node-id="15:1339" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[7.5px]" data-node-id="15:1340" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[7.5px]" data-node-id="15:1341" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[7.5px]" data-node-id="15:1342" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[7.5px]" data-node-id="15:1343" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[22.5px] size-[3.75px] top-[7.5px]" data-node-id="15:1344" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[7.5px]" data-node-id="15:1345" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-0 size-[3.75px] top-[11.25px]" data-node-id="15:1346" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[11.25px]" data-node-id="15:1347" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[11.25px]" data-node-id="15:1348" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[11.25px]" data-node-id="15:1349" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[11.25px]" data-node-id="15:1350" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[11.25px]" data-node-id="15:1351" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[11.25px]" data-node-id="15:1352" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[26.25px] size-[3.75px] top-[11.25px]" data-node-id="15:1353" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[15px]" data-node-id="15:1354" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[3.75px] size-[3.75px] top-[15px]" data-node-id="15:1355" data-name="Пиксель" />
                <div className="absolute bg-white left-[7.5px] size-[3.75px] top-[15px]" data-node-id="15:1356" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[15px]" data-node-id="15:1357" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[15px]" data-node-id="15:1358" data-name="Пиксель" />
                <div className="absolute bg-white left-[18.75px] size-[3.75px] top-[15px]" data-node-id="15:1359" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[22.5px] size-[3.75px] top-[15px]" data-node-id="15:1360" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[15px]" data-node-id="15:1361" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[18.75px]" data-node-id="15:1362" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[18.75px]" data-node-id="15:1363" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[18.75px]" data-node-id="15:1364" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[18.75px]" data-node-id="15:1365" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[18.75px]" data-node-id="15:1366" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[18.75px]" data-node-id="15:1367" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[18.75px]" data-node-id="15:1368" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[18.75px]" data-node-id="15:1369" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[22.5px]" data-node-id="15:1370" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[22.5px]" data-node-id="15:1371" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[22.5px]" data-node-id="15:1372" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[22.5px]" data-node-id="15:1373" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[22.5px]" data-node-id="15:1374" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[22.5px]" data-node-id="15:1375" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[22.5px]" data-node-id="15:1376" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[22.5px]" data-node-id="15:1377" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[26.25px]" data-node-id="15:1378" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[26.25px]" data-node-id="15:1379" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[26.25px]" data-node-id="15:1380" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[26.25px]" data-node-id="15:1381" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[26.25px]" data-node-id="15:1382" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[26.25px]" data-node-id="15:1383" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[26.25px]" data-node-id="15:1384" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[26.25px]" data-node-id="15:1385" data-name="Пиксель" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[13px] whitespace-nowrap" data-node-id="15:1386">
                Искатель
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="15:1387" data-name="Иконка · down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[40px] pt-[16px] px-[40px] relative w-full" data-node-id="15:1389" data-name="Содержимое экрана">
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="15:1745" data-name="Заголовок экрана">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start leading-[1.4] min-w-px relative whitespace-nowrap" data-node-id="15:1746" data-name="Название">
                <p className="font-['Pixelify_Sans:SemiBold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[36px]" data-node-id="15:1747">
                  Настройки
                </p>
                <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#a3aea1] text-[13px]" data-node-id="15:1748">
                  Лаунчер, который подстраивается под тебя.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[20px] items-start relative shrink-0 w-full" data-node-id="15:1749" data-name="Колонки настроек">
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative" data-node-id="15:1750" data-name="Оформление и система">
                <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[12px] items-start px-[22px] py-[16px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1752" data-name="Оформление">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[20px] whitespace-nowrap" data-node-id="15:1753">
                    Оформление
                  </p>
                  <div className="content-stretch flex gap-[8px] items-center relative shrink-0 w-full" data-node-id="15:1754" data-name="Выбор темы">
                    <Component className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative rounded-[4px] shrink-0" propValue="Тёмная" propValue1={false} />
                    <Component1 className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Светлая" />
                    <Component1 className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Как в системе" />
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="15:1763" data-name="Язык интерфейса">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1764">
                      Язык интерфейса
                    </p>
                    <div className="bg-[#111713] border border-[#354036] border-solid content-stretch flex gap-[8px] items-start p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1765" data-name="Поле · Язык интерфейса">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1766">
                        Русский
                      </p>
                      <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1767" data-name="Гибкий отступ" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[14px] whitespace-nowrap" data-node-id="15:1768">
                        ⌄
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[12px] items-start px-[22px] py-[16px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1769" data-name="Java и память">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[20px] whitespace-nowrap" data-node-id="15:1770">
                    Java и память
                  </p>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="15:1771" data-name="Среда выполнения">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1772">
                      Среда выполнения
                    </p>
                    <div className="bg-[#111713] border border-[#354036] border-solid content-stretch flex gap-[8px] items-start p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1773" data-name="Поле · Среда выполнения">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1774">
                        Автоматически · Java 21
                      </p>
                      <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1775" data-name="Гибкий отступ" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[14px] whitespace-nowrap" data-node-id="15:1776">
                        ⌄
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="15:1777" data-name="Путь к Java">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1778">
                      Путь к Java
                    </p>
                    <div className="bg-[#111713] border border-[#354036] border-solid content-stretch flex gap-[8px] items-start p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1779" data-name="Поле · Путь к Java">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1780">
                        Встроенная Java / bin / java
                      </p>
                      <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1781" data-name="Гибкий отступ" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[14px] whitespace-nowrap" data-node-id="15:1782">
                        ⌄
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1783" data-name="Выделенная RAM">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1784">
                      Оперативная память
                    </p>
                    <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1785" data-name="Гибкий отступ" />
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[18px] whitespace-nowrap" data-node-id="15:1786">
                      4 ГБ
                    </p>
                  </div>
                  <div className="bg-[#354036] content-stretch flex h-[6px] items-start relative shrink-0 w-full" data-node-id="15:1787" data-name="Выделение памяти">
                    <div className="bg-[#e8bf65] h-[6px] relative shrink-0 w-[140px]" data-node-id="15:1788" data-name="Выделено" />
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1789">
                    Рекомендуется 4–6 ГБ · доступно 16 ГБ
                  </p>
                </div>
              </div>
              <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px relative" data-node-id="15:1751" data-name="Игра и приватность">
                <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[12px] items-start px-[22px] py-[16px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1790" data-name="Облако">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[20px] whitespace-nowrap" data-node-id="15:1791">
                    Облако
                  </p>
                  <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="15:1792" data-name="Синхронизация профилей">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative" data-node-id="15:1793" data-name="Описание">
                      <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1794">
                        Синхронизация профилей
                      </p>
                      <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#a3aea1] text-[11px] w-[min-content]" data-node-id="15:1795">
                        Настройки доступны на твоих устройствах.
                      </p>
                    </div>
                    <div className="bg-[#e8bf65] content-stretch flex h-[22px] items-start justify-end p-[4px] relative rounded-[3px] shrink-0 w-[38px]" data-node-id="15:1796" data-name="Переключатель · вкл">
                      <div className="bg-[#111713] relative rounded-[1px] shrink-0 size-[14px]" data-node-id="15:1797" data-name="Ручка" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="15:1798" data-name="Резервные копии миров">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative" data-node-id="15:1799" data-name="Описание">
                      <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1800">
                        Резервные копии миров
                      </p>
                      <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#a3aea1] text-[11px] w-[min-content]" data-node-id="15:1801">
                        Сохранять перед обновлением сборки.
                      </p>
                    </div>
                    <div className="bg-[#e8bf65] content-stretch flex h-[22px] items-start justify-end p-[4px] relative rounded-[3px] shrink-0 w-[38px]" data-node-id="15:1802" data-name="Переключатель · вкл">
                      <div className="bg-[#111713] relative rounded-[1px] shrink-0 size-[14px]" data-node-id="15:1803" data-name="Ручка" />
                    </div>
                  </div>
                </div>
                <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[12px] items-start px-[22px] py-[16px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1804" data-name="Приватность">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[20px] whitespace-nowrap" data-node-id="15:1805">
                    Приватность
                  </p>
                  <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="15:1806" data-name="Анонимная диагностика">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative" data-node-id="15:1807" data-name="Описание">
                      <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1808">
                        Анонимная диагностика
                      </p>
                      <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#a3aea1] text-[11px] w-[min-content]" data-node-id="15:1809">
                        Помогает находить ошибки лаунчера.
                      </p>
                    </div>
                    <div className="bg-[#3b473b] content-stretch flex h-[22px] items-start p-[4px] relative rounded-[3px] shrink-0 w-[38px]" data-node-id="15:1810" data-name="Переключатель · выкл">
                      <div className="bg-[#b1bcac] relative rounded-[1px] shrink-0 size-[14px]" data-node-id="15:1811" data-name="Ручка" />
                    </div>
                  </div>
                  <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="15:1812" data-name="Скрывать имя в журнале">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative" data-node-id="15:1813" data-name="Описание">
                      <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1814">
                        Скрывать имя в журнале
                      </p>
                      <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#a3aea1] text-[11px] w-[min-content]" data-node-id="15:1815">
                        Личные данные не попадут в лог.
                      </p>
                    </div>
                    <div className="bg-[#e8bf65] content-stretch flex h-[22px] items-start justify-end p-[4px] relative rounded-[3px] shrink-0 w-[38px]" data-node-id="15:1816" data-name="Переключатель · вкл">
                      <div className="bg-[#111713] relative rounded-[1px] shrink-0 size-[14px]" data-node-id="15:1817" data-name="Ручка" />
                    </div>
                  </div>
                </div>
                <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col items-start px-[22px] py-[16px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1818" data-name="Поведение лаунчера">
                  <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="15:1819" data-name="Свернуть после запуска">
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative" data-node-id="15:1820" data-name="Описание">
                      <p className="font-['Inter:Medium'] font-medium relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1821">
                        Свернуть после запуска
                      </p>
                      <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#a3aea1] text-[11px] w-[min-content]" data-node-id="15:1822">
                        Лаунчер вернётся, когда закроешь игру.
                      </p>
                    </div>
                    <div className="bg-[#e8bf65] content-stretch flex h-[22px] items-start justify-end p-[4px] relative rounded-[3px] shrink-0 w-[38px]" data-node-id="15:1823" data-name="Переключатель · вкл">
                      <div className="bg-[#111713] relative rounded-[1px] shrink-0 size-[14px]" data-node-id="15:1824" data-name="Ручка" />
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1825" data-name="Сохранение настроек">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1826">
                Изменения применяются после сохранения.
              </p>
              <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1827" data-name="Гибкий отступ" />
              <Component1 className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Сбросить" />
              <Component className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative rounded-[4px] shrink-0" propValue="Сохранить изменения" propValue1={false} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
