const imgPlay = "https://www.figma.com/api/mcp/asset/ee5068d0-d6b8-4396-bcd5-9583c224dbd8.svg";
const img = "https://www.figma.com/api/mcp/asset/97432392-fe69-4345-a188-5c1a21f42250.svg";
const imgMin = "https://www.figma.com/api/mcp/asset/b13fc03a-a91c-461e-8317-d2b8e4034bc1.svg";
const imgMax = "https://www.figma.com/api/mcp/asset/231871ba-6c4b-4e47-9b4a-ad661d20d11d.svg";
const imgClose = "https://www.figma.com/api/mcp/asset/f5e4b4ff-27ec-4370-95e2-bba4babc792f.svg";
const img1 = "https://www.figma.com/api/mcp/asset/86b7e6fd-5cd5-4f47-8afe-c8f717af54d8.svg";
const imgHome = "https://www.figma.com/api/mcp/asset/6d3a2b30-6ef4-42c6-a696-3368b36c76f3.svg";
const imgProfiles = "https://www.figma.com/api/mcp/asset/b8aba895-db55-4882-a984-37432e425210.svg";
const imgMods = "https://www.figma.com/api/mcp/asset/9075ea3d-7663-4af1-9657-2f292e2f18ad.svg";
const imgPack = "https://www.figma.com/api/mcp/asset/6cf3cd4e-8f32-419d-8b21-30d103f87d4f.svg";
const imgShader = "https://www.figma.com/api/mcp/asset/13238f22-bc7d-4afd-ae68-5fc231f01cc9.svg";
const imgAccount = "https://www.figma.com/api/mcp/asset/7506061d-7fed-416a-93b5-e31ce2f3ad3b.svg";
const imgNews = "https://www.figma.com/api/mcp/asset/112e7bcd-f91e-4438-a9cb-ef8703e1fa59.svg";
const imgSettings = "https://www.figma.com/api/mcp/asset/fb718933-bbe1-469e-a5e6-db750208e72f.svg";
const imgDownload = "https://www.figma.com/api/mcp/asset/4b6010cf-7c19-41c3-8596-71a8b685b996.svg";
const imgMenu = "https://www.figma.com/api/mcp/asset/1cc30b11-5d22-4a6c-bea1-8f2a9c752d01.svg";
const imgDown = "https://www.figma.com/api/mcp/asset/fc0344de-91b3-4a78-bd35-85724dde651e.svg";

type ComponentProps = {
  className?: string;
  propValue?: string;
};

function Component({ className, propValue = "Настроить" }: ComponentProps) {
  return (
    <div className={className || "bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px]"} data-node-id="15:63" data-name="Кнопка / Вторичная">
      <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:64">
        {propValue}
      </p>
    </div>
  );
}

type Component1Props = {
  className?: string;
  propValue?: string;
  propValue1?: boolean;
  propValue2?: "Обычная";
};

function Component1({ className, propValue = "Открыть портал", propValue1 = true, propValue2 = "Обычная" }: Component1Props) {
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

export default function Component06() {
  return (
    <div className="bg-[#111713] content-stretch flex flex-col items-start relative size-full" data-node-id="15:18" data-name="06 · Аккаунты">
      <div className="bg-[#0d120f] content-stretch flex gap-[10px] h-[40px] items-center overflow-clip pl-[20px] relative shrink-0 w-[1440px]" data-node-id="15:854" data-name="Панель окна">
        <div className="relative shrink-0 size-[14px]" data-node-id="15:855" data-name="Золотая звезда">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:856">
          ASTRA LAUNCHER
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:857" data-name="Свободное пространство" />
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:858" data-name="Управление окном · min">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:859" data-name="Иконка · min">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMin} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:861" data-name="Управление окном · max">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:862" data-name="Иконка · max">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMax} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:864" data-name="Управление окном · close">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:865" data-name="Иконка · close">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-node-id="15:867" data-name="Область приложения">
        <div className="bg-[#111713] content-stretch flex flex-col gap-[8px] h-full items-start overflow-clip p-[20px] relative shrink-0 w-[224px]" data-node-id="15:868" data-name="Меню">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip pb-[30px] pt-[12px] relative shrink-0" data-node-id="15:869" data-name="Бренд">
            <div className="relative shrink-0 size-[28px]" data-node-id="15:870" data-name="Золотая звезда">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
            <p className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[#f4f1e7] text-[27px] whitespace-nowrap" data-node-id="15:871">
              ASTRA
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:872" data-name="Главная">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:873" data-name="Иконка · home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:875">
              Главная
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:876" data-name="Профили">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:877" data-name="Иконка · profiles">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfiles} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:879">
              Профили
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:880" data-name="Моды и сборки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:881" data-name="Иконка · mods">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMods} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:883">
              Моды и сборки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:884" data-name="Ресурспаки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:885" data-name="Иконка · pack">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:887">
              Ресурспаки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:888" data-name="Шейдеры">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:889" data-name="Иконка · shader">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShader} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:891">
              Шейдеры
            </p>
          </div>
          <div className="bg-[#2b3023] content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:892" data-name="Аккаунты">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:893" data-name="Иконка · account">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAccount} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[13px] whitespace-nowrap" data-node-id="15:895">
              Аккаунты
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:896" data-name="Новости">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:897" data-name="Иконка · news">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNews} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:899">
              Новости
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:900" data-name="Настройки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:901" data-name="Иконка · settings">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:903">
              Настройки
            </p>
          </div>
          <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:904" data-name="Гибкая высота" />
          <div className="content-stretch flex gap-[12px] items-start overflow-clip p-[12px] relative shrink-0 w-full" data-node-id="15:905" data-name="Загрузки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:906" data-name="Иконка · download">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDownload} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:908">
              Загрузки
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-[163px]" data-node-id="15:909" data-name="Версия и меню">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:910">
              Astra 1.0.4
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:911" data-name="Свободное пространство" />
            <div className="relative shrink-0 size-[18px]" data-node-id="15:912" data-name="Иконка · menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </div>
          </div>
        </div>
        <div className="bg-[#111713] content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="15:914" data-name="Рабочая область">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[40px] relative shrink-0 w-full" data-node-id="15:915" data-name="Верхняя панель">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:916">
              Твой мир начинается со звезды
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:917" data-name="Свободное пространство" />
            <div className="bg-[#172019] content-stretch flex gap-[10px] items-center overflow-clip p-[8px] relative rounded-[4px] shrink-0" data-node-id="15:918" data-name="Сменить аккаунт">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 size-[30px]" data-node-id="15:919" data-name="Скин Стива">
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-0" data-node-id="15:920" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-0" data-node-id="15:921" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-0" data-node-id="15:922" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-0" data-node-id="15:923" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-0" data-node-id="15:924" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-0" data-node-id="15:925" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-0" data-node-id="15:926" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-0" data-node-id="15:927" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[3.75px]" data-node-id="15:928" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-[3.75px]" data-node-id="15:929" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-[3.75px]" data-node-id="15:930" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-[3.75px]" data-node-id="15:931" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-[3.75px]" data-node-id="15:932" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-[3.75px]" data-node-id="15:933" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-[3.75px]" data-node-id="15:934" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[3.75px]" data-node-id="15:935" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[7.5px]" data-node-id="15:936" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[3.75px] size-[3.75px] top-[7.5px]" data-node-id="15:937" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[7.5px]" data-node-id="15:938" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[7.5px]" data-node-id="15:939" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[7.5px]" data-node-id="15:940" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[7.5px]" data-node-id="15:941" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[22.5px] size-[3.75px] top-[7.5px]" data-node-id="15:942" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[7.5px]" data-node-id="15:943" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-0 size-[3.75px] top-[11.25px]" data-node-id="15:944" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[11.25px]" data-node-id="15:945" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[11.25px]" data-node-id="15:946" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[11.25px]" data-node-id="15:947" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[11.25px]" data-node-id="15:948" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[11.25px]" data-node-id="15:949" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[11.25px]" data-node-id="15:950" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[26.25px] size-[3.75px] top-[11.25px]" data-node-id="15:951" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[15px]" data-node-id="15:952" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[3.75px] size-[3.75px] top-[15px]" data-node-id="15:953" data-name="Пиксель" />
                <div className="absolute bg-white left-[7.5px] size-[3.75px] top-[15px]" data-node-id="15:954" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[15px]" data-node-id="15:955" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[15px]" data-node-id="15:956" data-name="Пиксель" />
                <div className="absolute bg-white left-[18.75px] size-[3.75px] top-[15px]" data-node-id="15:957" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[22.5px] size-[3.75px] top-[15px]" data-node-id="15:958" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[15px]" data-node-id="15:959" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[18.75px]" data-node-id="15:960" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[18.75px]" data-node-id="15:961" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[18.75px]" data-node-id="15:962" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[18.75px]" data-node-id="15:963" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[18.75px]" data-node-id="15:964" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[18.75px]" data-node-id="15:965" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[18.75px]" data-node-id="15:966" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[18.75px]" data-node-id="15:967" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[22.5px]" data-node-id="15:968" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[22.5px]" data-node-id="15:969" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[22.5px]" data-node-id="15:970" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[22.5px]" data-node-id="15:971" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[22.5px]" data-node-id="15:972" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[22.5px]" data-node-id="15:973" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[22.5px]" data-node-id="15:974" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[22.5px]" data-node-id="15:975" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[26.25px]" data-node-id="15:976" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[26.25px]" data-node-id="15:977" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[26.25px]" data-node-id="15:978" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[26.25px]" data-node-id="15:979" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[26.25px]" data-node-id="15:980" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[26.25px]" data-node-id="15:981" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[26.25px]" data-node-id="15:982" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[26.25px]" data-node-id="15:983" data-name="Пиксель" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[13px] whitespace-nowrap" data-node-id="15:984">
                Искатель
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="15:985" data-name="Иконка · down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px overflow-clip pb-[40px] pt-[16px] px-[40px] relative w-full" data-node-id="15:987" data-name="Содержимое экрана">
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="15:1619" data-name="Заголовок экрана">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start leading-[1.4] min-w-px relative whitespace-nowrap" data-node-id="15:1620" data-name="Название">
                <p className="font-['Pixelify_Sans:SemiBold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[36px]" data-node-id="15:1621">
                  Аккаунты
                </p>
                <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#a3aea1] text-[13px]" data-node-id="15:1622">
                  Выбирай, кем начнётся твоё следующее приключение.
                </p>
              </div>
              <Component1 className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative rounded-[4px] shrink-0" propValue="Добавить аккаунт" propValue1={false} />
            </div>
            <div className="bg-[#191f1b] border border-[#e8bf65] border-solid content-stretch flex flex-col items-start p-[24px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1627" data-name="Искатель">
              <div className="content-stretch flex gap-[18px] items-center relative shrink-0 w-full" data-node-id="15:1628" data-name="Управление аккаунтом">
                <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[64px]" data-node-id="15:1629" data-name="Знак · ✦">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1630">
                    ✦
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1631" data-name="Данные аккаунта">
                  <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[20px]" data-node-id="15:1632">
                    Искатель
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[13px]" data-node-id="15:1633">
                    Microsoft · лицензия Java Edition
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#9abb9b] text-[11px]" data-node-id="15:1634">
                    Основной аккаунт
                  </p>
                </div>
                <Component1 className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative rounded-[4px] shrink-0" propValue="Изменить скин" propValue1={false} />
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="•••" />
              </div>
            </div>
            <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col items-start p-[24px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1641" data-name="Странник">
              <div className="content-stretch flex gap-[18px] items-center relative shrink-0 w-full" data-node-id="15:1642" data-name="Управление аккаунтом">
                <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[64px]" data-node-id="15:1643" data-name="Знак · ◇">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[24px] whitespace-nowrap" data-node-id="15:1644">
                    ◇
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1645" data-name="Данные аккаунта">
                  <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[20px]" data-node-id="15:1646">
                    Странник
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[13px]" data-node-id="15:1647">
                    Офлайн · локальные миры
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#9abb9b] text-[11px]" data-node-id="15:1648">
                    Не требует входа
                  </p>
                </div>
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Выбрать" />
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="•••" />
              </div>
            </div>
            <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col items-start p-[24px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1653" data-name="Гость">
              <div className="content-stretch flex gap-[18px] items-center relative shrink-0 w-full" data-node-id="15:1654" data-name="Управление аккаунтом">
                <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[64px]" data-node-id="15:1655" data-name="Знак · □">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[24px] whitespace-nowrap" data-node-id="15:1656">
                    □
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1657" data-name="Данные аккаунта">
                  <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[20px]" data-node-id="15:1658">
                    Гость
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[13px]" data-node-id="15:1659">
                    Временная сессия
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#9abb9b] text-[11px]" data-node-id="15:1660">
                    Не сохраняет данные входа
                  </p>
                </div>
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Войти как гость" />
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="•••" />
              </div>
            </div>
            <div className="[word-break:break-word] bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[8px] items-start leading-[1.4] not-italic p-[20px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1665" data-name="Безопасность">
              <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[15px] whitespace-nowrap" data-node-id="15:1666">
                Твои данные остаются твоими
              </p>
              <p className="font-['Inter:Regular'] font-normal min-w-full relative shrink-0 text-[#a3aea1] text-[13px] w-[min-content]" data-node-id="15:1667">
                Вход Microsoft проходит в браузере. Astra не получает и не хранит твой пароль. Офлайн-аккаунты подходят для локальной игры.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
