const imgPack = "https://www.figma.com/api/mcp/asset/82019cc4-0a7f-4628-83af-605a359d7d3b.svg";
const imgDown = "https://www.figma.com/api/mcp/asset/c8fbebae-f82b-4d64-807a-38f660127b4f.svg";
const img2 = "https://www.figma.com/api/mcp/asset/1b8bf78c-b9b3-4f24-a1c0-d606b3f35aab.png";
const img = "https://www.figma.com/api/mcp/asset/2fa412db-c084-461c-9e28-9d5f2e87eb97.svg";
const imgMin = "https://www.figma.com/api/mcp/asset/2e95e32d-268a-4b16-9721-e08434818cf5.svg";
const imgMax = "https://www.figma.com/api/mcp/asset/f5edd295-9331-4ff0-87c3-86c5968689a2.svg";
const imgClose = "https://www.figma.com/api/mcp/asset/79bd9aef-9152-466d-8334-c9e845d9edec.svg";
const img1 = "https://www.figma.com/api/mcp/asset/3cf4adff-4dda-4c62-adcd-47a0612cb69c.svg";
const imgHome = "https://www.figma.com/api/mcp/asset/dfa82f13-f08d-449a-8027-c1585d754df4.svg";
const imgProfiles = "https://www.figma.com/api/mcp/asset/4d4de2c4-42ac-4379-92b5-6f6df722bf32.svg";
const imgMods = "https://www.figma.com/api/mcp/asset/277bdc35-8937-4259-9f0d-c89ce0def082.svg";
const imgPack1 = "https://www.figma.com/api/mcp/asset/58186c78-6c22-4870-8c96-3a42be11830a.svg";
const imgShader = "https://www.figma.com/api/mcp/asset/77ac584d-3366-4462-81e8-8c17cc0871ee.svg";
const imgAccount = "https://www.figma.com/api/mcp/asset/5db8a19a-95e6-4703-aa92-a6135ed5a708.svg";
const imgNews = "https://www.figma.com/api/mcp/asset/fa9c8144-0986-4d41-9824-66950bd04489.svg";
const imgSettings = "https://www.figma.com/api/mcp/asset/c1ea3237-369a-41b4-af7d-7cb55c8d029b.svg";
const imgDownload = "https://www.figma.com/api/mcp/asset/f5a1fee6-1557-4664-a851-b1d86ffc1175.svg";
const imgMenu = "https://www.figma.com/api/mcp/asset/97b55c34-3cf7-4758-bd70-a5e35d4b9176.svg";
const imgDown1 = "https://www.figma.com/api/mcp/asset/e9eca521-f1b5-4077-abb8-a8cdc108ea04.svg";
const imgPlay = "https://www.figma.com/api/mcp/asset/10bf67d1-d3c3-407e-904b-1cf47f3c02ac.svg";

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

function Component1({ className }: { className?: string }) {
  return (
    <div className={className || "bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[12px] h-[140px] items-start px-[24px] py-[20px] relative rounded-[4px] w-[500px]"} data-node-id="15:66" data-name="Карточка / Активный профиль">
      <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="15:67" data-name="Заголовок профиля">
        <div className="relative shrink-0 size-[28px]" data-node-id="15:68" data-name="Иконка · pack">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack} />
        </div>
        <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.4] min-w-px not-italic overflow-clip relative" data-node-id="15:70" data-name="Название и версия">
          <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[18px] whitespace-nowrap" data-node-id="15:71">
            Моё приключение
          </p>
          <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px] whitespace-pre" data-node-id="15:72">{`Minecraft 1.21.1  ·  Fabric`}</p>
        </div>
        <div className="relative shrink-0 size-[20px]" data-node-id="15:73" data-name="Иконка · down">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown} />
        </div>
      </div>
      <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="15:75" data-name="Параметры">
        <div className="bg-[#242d25] content-stretch flex items-start overflow-clip px-[9px] py-[6px] relative rounded-[3px] shrink-0" data-node-id="15:76" data-name="24 мода">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:77">
            24 мода
          </p>
        </div>
        <div className="bg-[#242d25] content-stretch flex items-start overflow-clip px-[9px] py-[6px] relative rounded-[3px] shrink-0" data-node-id="15:78" data-name="RAM 4 ГБ">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:79">
            RAM 4 ГБ
          </p>
        </div>
        <div className="bg-[#242d25] content-stretch flex items-start overflow-clip px-[9px] py-[6px] relative rounded-[3px] shrink-0" data-node-id="15:80" data-name="Готов к запуску">
          <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#93b59b] text-[11px] whitespace-nowrap" data-node-id="15:81">
            Готов к запуску
          </p>
        </div>
      </div>
    </div>
  );
}

export default function Component01() {
  return (
    <div className="bg-[#111713] content-stretch flex flex-col items-start relative size-full" data-node-id="15:13" data-name="01 · Главная / тёмная">
      <div className="bg-[#0d120f] content-stretch flex gap-[10px] h-[40px] items-center overflow-clip pl-[20px] relative shrink-0 w-[1440px]" data-node-id="15:85" data-name="Панель окна">
        <div className="relative shrink-0 size-[14px]" data-node-id="15:86" data-name="Золотая звезда">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:87">
          ASTRA LAUNCHER
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:88" data-name="Свободное пространство" />
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:89" data-name="Управление окном · min">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:90" data-name="Иконка · min">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMin} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:92" data-name="Управление окном · max">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:93" data-name="Иконка · max">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMax} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:95" data-name="Управление окном · close">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:96" data-name="Иконка · close">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-node-id="15:98" data-name="Область приложения">
        <div className="bg-[#111713] content-stretch flex flex-col gap-[8px] h-full items-start overflow-clip p-[20px] relative shrink-0 w-[224px]" data-node-id="15:99" data-name="Меню">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip pb-[30px] pt-[12px] relative shrink-0" data-node-id="15:100" data-name="Бренд">
            <div className="relative shrink-0 size-[28px]" data-node-id="15:101" data-name="Золотая звезда">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
            <p className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[#f4f1e7] text-[27px] whitespace-nowrap" data-node-id="15:102">
              ASTRA
            </p>
          </div>
          <div className="bg-[#2b3023] content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:103" data-name="Главная">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:104" data-name="Иконка · home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[13px] whitespace-nowrap" data-node-id="15:106">
              Главная
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:107" data-name="Профили">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:108" data-name="Иконка · profiles">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfiles} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:110">
              Профили
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:111" data-name="Моды и сборки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:112" data-name="Иконка · mods">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMods} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:114">
              Моды и сборки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:115" data-name="Ресурспаки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:116" data-name="Иконка · pack">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack1} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:118">
              Ресурспаки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:119" data-name="Шейдеры">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:120" data-name="Иконка · shader">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShader} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:122">
              Шейдеры
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:123" data-name="Аккаунты">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:124" data-name="Иконка · account">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAccount} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:126">
              Аккаунты
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:127" data-name="Новости">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:128" data-name="Иконка · news">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNews} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:130">
              Новости
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:131" data-name="Настройки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:132" data-name="Иконка · settings">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:134">
              Настройки
            </p>
          </div>
          <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:135" data-name="Гибкая высота" />
          <div className="content-stretch flex gap-[12px] items-start overflow-clip p-[12px] relative shrink-0 w-full" data-node-id="15:136" data-name="Загрузки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:137" data-name="Иконка · download">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDownload} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:139">
              Загрузки
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-[163px]" data-node-id="15:140" data-name="Версия и меню">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:141">
              Astra 1.0.4
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:142" data-name="Свободное пространство" />
            <div className="relative shrink-0 size-[18px]" data-node-id="15:143" data-name="Иконка · menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </div>
          </div>
        </div>
        <div className="bg-[#111713] content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="15:145" data-name="Рабочая область">
          <div className="absolute h-[860px] left-0 top-0 w-[1216px]" data-node-id="15:146" data-name="Лес на рассвете · Стив">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img2} />
          </div>
          <div className="absolute bg-gradient-to-r from-[rgba(13,23,15,0.76)] h-[860px] left-0 to-[rgba(16,26,17,0.05)] top-0 via-[65%] via-[rgba(16,26,17,0.12)] w-[1216px]" data-node-id="15:147" data-name="Тень для читаемости" />
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[40px] relative shrink-0 w-full" data-node-id="15:148" data-name="Верхняя панель">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[11px] whitespace-nowrap" data-node-id="15:149">
              MINECRAFT JAVA
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:150" data-name="Свободное пространство" />
            <div className="bg-[#172019] content-stretch flex gap-[10px] items-center overflow-clip p-[8px] relative rounded-[4px] shrink-0" data-node-id="15:151" data-name="Сменить аккаунт">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 size-[30px]" data-node-id="15:152" data-name="Скин Стива">
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-0" data-node-id="15:153" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-0" data-node-id="15:154" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-0" data-node-id="15:155" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-0" data-node-id="15:156" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-0" data-node-id="15:157" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-0" data-node-id="15:158" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-0" data-node-id="15:159" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-0" data-node-id="15:160" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[3.75px]" data-node-id="15:161" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-[3.75px]" data-node-id="15:162" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-[3.75px]" data-node-id="15:163" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-[3.75px]" data-node-id="15:164" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-[3.75px]" data-node-id="15:165" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-[3.75px]" data-node-id="15:166" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-[3.75px]" data-node-id="15:167" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[3.75px]" data-node-id="15:168" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[7.5px]" data-node-id="15:169" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[3.75px] size-[3.75px] top-[7.5px]" data-node-id="15:170" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[7.5px]" data-node-id="15:171" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[7.5px]" data-node-id="15:172" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[7.5px]" data-node-id="15:173" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[7.5px]" data-node-id="15:174" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[22.5px] size-[3.75px] top-[7.5px]" data-node-id="15:175" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[7.5px]" data-node-id="15:176" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-0 size-[3.75px] top-[11.25px]" data-node-id="15:177" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[11.25px]" data-node-id="15:178" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[11.25px]" data-node-id="15:179" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[11.25px]" data-node-id="15:180" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[11.25px]" data-node-id="15:181" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[11.25px]" data-node-id="15:182" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[11.25px]" data-node-id="15:183" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[26.25px] size-[3.75px] top-[11.25px]" data-node-id="15:184" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[15px]" data-node-id="15:185" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[3.75px] size-[3.75px] top-[15px]" data-node-id="15:186" data-name="Пиксель" />
                <div className="absolute bg-white left-[7.5px] size-[3.75px] top-[15px]" data-node-id="15:187" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[15px]" data-node-id="15:188" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[15px]" data-node-id="15:189" data-name="Пиксель" />
                <div className="absolute bg-white left-[18.75px] size-[3.75px] top-[15px]" data-node-id="15:190" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[22.5px] size-[3.75px] top-[15px]" data-node-id="15:191" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[15px]" data-node-id="15:192" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[18.75px]" data-node-id="15:193" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[18.75px]" data-node-id="15:194" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[18.75px]" data-node-id="15:195" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[18.75px]" data-node-id="15:196" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[18.75px]" data-node-id="15:197" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[18.75px]" data-node-id="15:198" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[18.75px]" data-node-id="15:199" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[18.75px]" data-node-id="15:200" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[22.5px]" data-node-id="15:201" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[22.5px]" data-node-id="15:202" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[22.5px]" data-node-id="15:203" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[22.5px]" data-node-id="15:204" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[22.5px]" data-node-id="15:205" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[22.5px]" data-node-id="15:206" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[22.5px]" data-node-id="15:207" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[22.5px]" data-node-id="15:208" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[26.25px]" data-node-id="15:209" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[26.25px]" data-node-id="15:210" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[26.25px]" data-node-id="15:211" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[26.25px]" data-node-id="15:212" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[26.25px]" data-node-id="15:213" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[26.25px]" data-node-id="15:214" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[26.25px]" data-node-id="15:215" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[26.25px]" data-node-id="15:216" data-name="Пиксель" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[13px] whitespace-nowrap" data-node-id="15:217">
                Искатель
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="15:218" data-name="Иконка · down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown1} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pl-[56px] pt-[28px] relative w-full" data-node-id="15:220" data-name="Приветствие и запуск">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[11px] whitespace-nowrap" data-node-id="15:221">
              НОВОЕ ПРИКЛЮЧЕНИЕ ЖДЁТ
            </p>
            <div className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[#faf4e3] text-[52px] whitespace-nowrap" data-node-id="15:222">
              <p className="leading-[1.4] mb-0">Твой мир начинается</p>
              <p className="leading-[1.4]">со звезды</p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#d4dccb] text-[15px] whitespace-nowrap" data-node-id="15:223">
              Знакомые блоки. Бесконечные возможности.
            </p>
            <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:224" data-name="Воздух над запуском" />
            <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-[500px]" data-node-id="15:225" data-name="Запуск игры">
              <Component1 className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[12px] h-[140px] items-start px-[24px] py-[20px] relative rounded-[4px] shrink-0 w-[500px]" />
              <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="15:242" data-name="Действия профиля">
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Сменить профиль" />
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" />
              </div>
              <div className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center justify-center px-[24px] py-[19px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:247" data-name="Кнопка / Запуск">
                <div className="relative shrink-0 size-[20px]" data-node-id="I15:247;15:46" data-name="Иконка · play">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlay} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#111713] text-[16px] whitespace-nowrap" data-node-id="I15:247;15:48">
                  Открыть портал
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip p-[32px] relative shrink-0 w-full" data-node-id="15:251" data-name="Состояние игры">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a7c894] text-[10px] whitespace-nowrap" data-node-id="15:252">
              ●
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#e1e8d9] text-[11px] whitespace-nowrap" data-node-id="15:253">
              Всё готово к игре
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:254" data-name="Свободное пространство" />
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#d6dfcc] text-[11px] whitespace-pre" data-node-id="15:255">{`Скин: Стив  ·  Изменить в аккаунтах`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
