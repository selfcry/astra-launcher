const imgPlay = "https://www.figma.com/api/mcp/asset/5d62b6e3-1475-43bc-b8ae-2e2335a87c76.svg";
const img = "https://www.figma.com/api/mcp/asset/52558f4b-899a-4e39-ae7d-eae534e0c191.svg";
const imgMin = "https://www.figma.com/api/mcp/asset/e6bdef22-726c-4d2e-8344-564771fe2a4e.svg";
const imgMax = "https://www.figma.com/api/mcp/asset/dca170ad-c78a-4a39-aeb3-792e0ec367fc.svg";
const imgClose = "https://www.figma.com/api/mcp/asset/e6a82271-b04c-432b-8d5a-c2ba85016ab7.svg";
const img1 = "https://www.figma.com/api/mcp/asset/91c7d188-4762-4ef2-acca-5b3fa5337c7f.svg";
const imgHome = "https://www.figma.com/api/mcp/asset/07e30059-aeee-4c28-aea5-ca46c8cc8b4d.svg";
const imgProfiles = "https://www.figma.com/api/mcp/asset/ea7dbc52-31c6-432b-9b7b-25182644fb9e.svg";
const imgMods = "https://www.figma.com/api/mcp/asset/64d261ad-76a6-4628-adb7-85b41dcc4122.svg";
const imgPack = "https://www.figma.com/api/mcp/asset/c1d6fa51-e4df-4e0a-8fcd-24615d2e00f3.svg";
const imgShader = "https://www.figma.com/api/mcp/asset/d1ba1aee-790a-4e8c-aa6d-0a0e44c75a5e.svg";
const imgAccount = "https://www.figma.com/api/mcp/asset/7d5a39dd-93c7-4909-a34b-83bb3cb4acf6.svg";
const imgNews = "https://www.figma.com/api/mcp/asset/bbc48736-6d5d-4aa1-8956-fb8bad8fa5e9.svg";
const imgSettings = "https://www.figma.com/api/mcp/asset/958bfae5-a381-41fb-bc35-41ec9d913a4c.svg";
const imgDownload = "https://www.figma.com/api/mcp/asset/57ee2aa2-7439-40bb-bb00-ba9eb657b4ae.svg";
const imgMenu = "https://www.figma.com/api/mcp/asset/b0e90107-b37b-41bb-a025-a5aa1b07278d.svg";
const imgDown = "https://www.figma.com/api/mcp/asset/12a209df-dd58-4c2d-b236-1d32bd998b78.svg";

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

export default function Component04() {
  return (
    <div className="bg-[#111713] content-stretch flex flex-col items-start relative size-full" data-node-id="15:16" data-name="04 · Профили">
      <div className="bg-[#0d120f] content-stretch flex gap-[10px] h-[40px] items-center overflow-clip pl-[20px] relative shrink-0 w-[1440px]" data-node-id="15:586" data-name="Панель окна">
        <div className="relative shrink-0 size-[14px]" data-node-id="15:587" data-name="Золотая звезда">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:588">
          ASTRA LAUNCHER
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:589" data-name="Свободное пространство" />
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:590" data-name="Управление окном · min">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:591" data-name="Иконка · min">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMin} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:593" data-name="Управление окном · max">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:594" data-name="Иконка · max">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMax} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:596" data-name="Управление окном · close">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:597" data-name="Иконка · close">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-node-id="15:599" data-name="Область приложения">
        <div className="bg-[#111713] content-stretch flex flex-col gap-[8px] h-full items-start overflow-clip p-[20px] relative shrink-0 w-[224px]" data-node-id="15:600" data-name="Меню">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip pb-[30px] pt-[12px] relative shrink-0" data-node-id="15:601" data-name="Бренд">
            <div className="relative shrink-0 size-[28px]" data-node-id="15:602" data-name="Золотая звезда">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
            <p className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[#f4f1e7] text-[27px] whitespace-nowrap" data-node-id="15:603">
              ASTRA
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:604" data-name="Главная">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:605" data-name="Иконка · home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:607">
              Главная
            </p>
          </div>
          <div className="bg-[#2b3023] content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:608" data-name="Профили">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:609" data-name="Иконка · profiles">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfiles} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[13px] whitespace-nowrap" data-node-id="15:611">
              Профили
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:612" data-name="Моды и сборки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:613" data-name="Иконка · mods">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMods} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:615">
              Моды и сборки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:616" data-name="Ресурспаки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:617" data-name="Иконка · pack">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:619">
              Ресурспаки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:620" data-name="Шейдеры">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:621" data-name="Иконка · shader">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShader} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:623">
              Шейдеры
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:624" data-name="Аккаунты">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:625" data-name="Иконка · account">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAccount} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:627">
              Аккаунты
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:628" data-name="Новости">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:629" data-name="Иконка · news">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNews} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:631">
              Новости
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:632" data-name="Настройки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:633" data-name="Иконка · settings">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:635">
              Настройки
            </p>
          </div>
          <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:636" data-name="Гибкая высота" />
          <div className="content-stretch flex gap-[12px] items-start overflow-clip p-[12px] relative shrink-0 w-full" data-node-id="15:637" data-name="Загрузки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:638" data-name="Иконка · download">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDownload} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:640">
              Загрузки
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-[163px]" data-node-id="15:641" data-name="Версия и меню">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:642">
              Astra 1.0.4
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:643" data-name="Свободное пространство" />
            <div className="relative shrink-0 size-[18px]" data-node-id="15:644" data-name="Иконка · menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </div>
          </div>
        </div>
        <div className="bg-[#111713] content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="15:646" data-name="Рабочая область">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[40px] relative shrink-0 w-full" data-node-id="15:647" data-name="Верхняя панель">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:648">
              Твой мир начинается со звезды
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:649" data-name="Свободное пространство" />
            <div className="bg-[#172019] content-stretch flex gap-[10px] items-center overflow-clip p-[8px] relative rounded-[4px] shrink-0" data-node-id="15:650" data-name="Сменить аккаунт">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 size-[30px]" data-node-id="15:651" data-name="Скин Стива">
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-0" data-node-id="15:652" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-0" data-node-id="15:653" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-0" data-node-id="15:654" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-0" data-node-id="15:655" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-0" data-node-id="15:656" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-0" data-node-id="15:657" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-0" data-node-id="15:658" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-0" data-node-id="15:659" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[3.75px]" data-node-id="15:660" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-[3.75px]" data-node-id="15:661" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-[3.75px]" data-node-id="15:662" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-[3.75px]" data-node-id="15:663" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-[3.75px]" data-node-id="15:664" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-[3.75px]" data-node-id="15:665" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-[3.75px]" data-node-id="15:666" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[3.75px]" data-node-id="15:667" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[7.5px]" data-node-id="15:668" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[3.75px] size-[3.75px] top-[7.5px]" data-node-id="15:669" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[7.5px]" data-node-id="15:670" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[7.5px]" data-node-id="15:671" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[7.5px]" data-node-id="15:672" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[7.5px]" data-node-id="15:673" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[22.5px] size-[3.75px] top-[7.5px]" data-node-id="15:674" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[7.5px]" data-node-id="15:675" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-0 size-[3.75px] top-[11.25px]" data-node-id="15:676" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[11.25px]" data-node-id="15:677" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[11.25px]" data-node-id="15:678" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[11.25px]" data-node-id="15:679" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[11.25px]" data-node-id="15:680" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[11.25px]" data-node-id="15:681" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[11.25px]" data-node-id="15:682" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[26.25px] size-[3.75px] top-[11.25px]" data-node-id="15:683" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[15px]" data-node-id="15:684" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[3.75px] size-[3.75px] top-[15px]" data-node-id="15:685" data-name="Пиксель" />
                <div className="absolute bg-white left-[7.5px] size-[3.75px] top-[15px]" data-node-id="15:686" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[15px]" data-node-id="15:687" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[15px]" data-node-id="15:688" data-name="Пиксель" />
                <div className="absolute bg-white left-[18.75px] size-[3.75px] top-[15px]" data-node-id="15:689" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[22.5px] size-[3.75px] top-[15px]" data-node-id="15:690" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[15px]" data-node-id="15:691" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[18.75px]" data-node-id="15:692" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[18.75px]" data-node-id="15:693" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[18.75px]" data-node-id="15:694" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[18.75px]" data-node-id="15:695" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[18.75px]" data-node-id="15:696" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[18.75px]" data-node-id="15:697" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[18.75px]" data-node-id="15:698" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[18.75px]" data-node-id="15:699" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[22.5px]" data-node-id="15:700" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[22.5px]" data-node-id="15:701" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[22.5px]" data-node-id="15:702" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[22.5px]" data-node-id="15:703" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[22.5px]" data-node-id="15:704" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[22.5px]" data-node-id="15:705" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[22.5px]" data-node-id="15:706" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[22.5px]" data-node-id="15:707" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[26.25px]" data-node-id="15:708" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[26.25px]" data-node-id="15:709" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[26.25px]" data-node-id="15:710" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[26.25px]" data-node-id="15:711" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[26.25px]" data-node-id="15:712" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[26.25px]" data-node-id="15:713" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[26.25px]" data-node-id="15:714" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[26.25px]" data-node-id="15:715" data-name="Пиксель" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[13px] whitespace-nowrap" data-node-id="15:716">
                Искатель
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="15:717" data-name="Иконка · down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-h-px overflow-clip pb-[40px] pt-[16px] px-[40px] relative w-full" data-node-id="15:719" data-name="Содержимое экрана">
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="15:1390" data-name="Заголовок экрана">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start leading-[1.4] min-w-px relative whitespace-nowrap" data-node-id="15:1391" data-name="Название">
                <p className="font-['Pixelify_Sans:SemiBold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[36px]" data-node-id="15:1392">
                  Профили
                </p>
                <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#a3aea1] text-[13px]" data-node-id="15:1393">
                  Твои миры, версии и сборки — всё на своём месте.
                </p>
              </div>
              <Component1 className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative rounded-[4px] shrink-0" propValue="Создать профиль" propValue1={false} />
            </div>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1398" data-name="Управление профилями">
              <div className="bg-[#283127] content-stretch flex items-start px-[10px] py-[7px] relative rounded-[3px] shrink-0" data-node-id="15:1399" data-name="Все профили · 3">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[11px] whitespace-nowrap" data-node-id="15:1400">
                  Все профили · 3
                </p>
              </div>
              <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1401" data-name="Гибкий отступ" />
              <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Импортировать .zip" />
            </div>
            <div className="content-stretch flex flex-[1_0_0] gap-[24px] items-start min-h-px relative w-full" data-node-id="15:1404" data-name="Список и настройки">
              <div className="content-stretch flex flex-col gap-[14px] items-start relative shrink-0 w-[530px]" data-node-id="15:1405" data-name="Список профилей">
                <div className="bg-[#191f1b] border border-[#e8bf65] border-solid content-stretch flex flex-col gap-[10px] items-start px-[20px] py-[16px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1406" data-name="Моё приключение">
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1407" data-name="Описание профиля">
                    <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[48px]" data-node-id="15:1408" data-name="Знак · ✦">
                      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1409">
                        ✦
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1410" data-name="Название и версия">
                      <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[17px]" data-node-id="15:1411">
                        Моё приключение
                      </p>
                      <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px]" data-node-id="15:1412">
                        Minecraft 1.21.1 · Fabric
                      </p>
                    </div>
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[14px] whitespace-nowrap" data-node-id="15:1413">
                      ●
                    </p>
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1414">
                    24 мода · RAM 4 ГБ
                  </p>
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1415" data-name="Действия">
                    <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Выбран" />
                    <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Копировать" />
                    <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1420" data-name="Гибкий отступ" />
                    <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="•••" />
                  </div>
                </div>
                <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[10px] items-start px-[20px] py-[16px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1423" data-name="Чистый мир">
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1424" data-name="Описание профиля">
                    <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[48px]" data-node-id="15:1425" data-name="Знак · ◇">
                      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1426">
                        ◇
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1427" data-name="Название и версия">
                      <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[17px]" data-node-id="15:1428">
                        Чистый мир
                      </p>
                      <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px]" data-node-id="15:1429">
                        Minecraft 1.21.1 · Без модов
                      </p>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1430">
                    0 модов · RAM 2 ГБ
                  </p>
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1431" data-name="Действия">
                    <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Выбрать" />
                    <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Копировать" />
                    <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1436" data-name="Гибкий отступ" />
                    <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="•••" />
                  </div>
                </div>
                <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[10px] items-start px-[20px] py-[16px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1439" data-name="Большая экспедиция">
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1440" data-name="Описание профиля">
                    <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[48px]" data-node-id="15:1441" data-name="Знак · ◇">
                      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1442">
                        ◇
                      </p>
                    </div>
                    <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1443" data-name="Название и версия">
                      <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[17px]" data-node-id="15:1444">
                        Большая экспедиция
                      </p>
                      <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px]" data-node-id="15:1445">
                        Minecraft 1.20.1 · Forge
                      </p>
                    </div>
                  </div>
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1446">
                    86 модов · RAM 6 ГБ
                  </p>
                  <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1447" data-name="Действия">
                    <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Выбрать" />
                    <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Копировать" />
                    <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1452" data-name="Гибкий отступ" />
                    <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="•••" />
                  </div>
                </div>
              </div>
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[18px] items-start min-w-px p-[24px] relative rounded-[4px]" data-node-id="15:1455" data-name="Настройки профиля">
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[20px] whitespace-nowrap" data-node-id="15:1456">
                  Настройки профиля
                </p>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="15:1457" data-name="Название">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1458">
                    Название
                  </p>
                  <div className="bg-[#111713] border border-[#354036] border-solid content-stretch flex gap-[8px] items-start p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1459" data-name="Поле · Название">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1460">
                      Моё приключение
                    </p>
                    <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1461" data-name="Гибкий отступ" />
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[14px] whitespace-nowrap" data-node-id="15:1462">
                      ⌄
                    </p>
                  </div>
                </div>
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1463" data-name="Версия и загрузчик">
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative" data-node-id="15:1464" data-name="Версия игры">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1465">
                      Версия игры
                    </p>
                    <div className="bg-[#111713] border border-[#354036] border-solid content-stretch flex gap-[8px] items-start p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1466" data-name="Поле · Версия игры">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1467">
                        1.21.1
                      </p>
                      <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1468" data-name="Гибкий отступ" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[14px] whitespace-nowrap" data-node-id="15:1469">
                        ⌄
                      </p>
                    </div>
                  </div>
                  <div className="content-stretch flex flex-[1_0_0] flex-col gap-[8px] items-start min-w-px relative" data-node-id="15:1470" data-name="Загрузчик">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1471">
                      Загрузчик
                    </p>
                    <div className="bg-[#111713] border border-[#354036] border-solid content-stretch flex gap-[8px] items-start p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1472" data-name="Поле · Загрузчик">
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1473">
                        Fabric
                      </p>
                      <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1474" data-name="Гибкий отступ" />
                      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[14px] whitespace-nowrap" data-node-id="15:1475">
                        ⌄
                      </p>
                    </div>
                  </div>
                </div>
                <div className="content-stretch flex flex-col gap-[8px] items-start relative shrink-0 w-full" data-node-id="15:1476" data-name="Папка игры">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1477">
                    Папка игры
                  </p>
                  <div className="bg-[#111713] border border-[#354036] border-solid content-stretch flex gap-[8px] items-start p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1478" data-name="Поле · Папка игры">
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[14px] whitespace-nowrap" data-node-id="15:1479">
                      Astra / profiles / adventure
                    </p>
                    <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1480" data-name="Гибкий отступ" />
                    <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[14px] whitespace-nowrap" data-node-id="15:1481">
                      ⌄
                    </p>
                  </div>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1482">
                  Оперативная память
                </p>
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1483" data-name="Выделенная память">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1484">
                    4 ГБ
                  </p>
                  <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1485" data-name="Гибкий отступ" />
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1486">
                    из 16 ГБ доступно
                  </p>
                </div>
                <div className="bg-[#354036] content-stretch flex h-[6px] items-start relative shrink-0 w-full" data-node-id="15:1487" data-name="Слайдер RAM">
                  <div className="bg-[#e8bf65] h-[6px] relative shrink-0 w-[110px]" data-node-id="15:1488" data-name="4 ГБ" />
                </div>
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1489" data-name="Сохранить профиль">
                  <Component1 className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative rounded-[4px] shrink-0" propValue="Сохранить" propValue1={false} />
                  <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Отмена" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
