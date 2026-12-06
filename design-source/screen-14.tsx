const imgPack = "https://www.figma.com/api/mcp/asset/a9bbc6cc-92b5-4331-b9e2-63999678ffab.svg";
const imgDown = "https://www.figma.com/api/mcp/asset/ac62b834-31a0-4852-b34c-609c176c8801.svg";
const img2 = "https://www.figma.com/api/mcp/asset/d3774dff-34fe-4008-a7be-f8a8238e46bb.png";
const img = "https://www.figma.com/api/mcp/asset/e05b95f0-899d-43c0-b4cb-fb19a2ba397a.svg";
const imgMin = "https://www.figma.com/api/mcp/asset/2e2fd88c-84f0-4507-9774-e95f11f14753.svg";
const imgMax = "https://www.figma.com/api/mcp/asset/25783b89-493b-49f2-823f-a5700a99a94b.svg";
const imgClose = "https://www.figma.com/api/mcp/asset/021041d5-5138-4135-ae71-6a41210aea78.svg";
const img1 = "https://www.figma.com/api/mcp/asset/19018b79-471c-41df-b5f9-40507537a478.svg";
const imgHome = "https://www.figma.com/api/mcp/asset/e52f3f9f-8925-4c06-b370-36d1c9853a78.svg";
const imgProfiles = "https://www.figma.com/api/mcp/asset/f5741633-cc25-4a84-9624-25b3f9fc3878.svg";
const imgMods = "https://www.figma.com/api/mcp/asset/3676d75d-aae9-49fa-90e3-60352d58099a.svg";
const imgPack1 = "https://www.figma.com/api/mcp/asset/845c1dac-1f38-466a-b36d-12063e72624b.svg";
const imgShader = "https://www.figma.com/api/mcp/asset/2d0ac94c-c44e-438b-a60c-35c3ce77b0d1.svg";
const imgAccount = "https://www.figma.com/api/mcp/asset/4ceeb983-2354-4f57-ac8d-15469dd26eeb.svg";
const imgNews = "https://www.figma.com/api/mcp/asset/00663489-1e8e-42d6-bb1f-4aeb0d17ee99.svg";
const imgSettings = "https://www.figma.com/api/mcp/asset/226118be-a64a-447d-91f0-255a6afc5519.svg";
const imgDownload = "https://www.figma.com/api/mcp/asset/5b212a6e-6aac-425f-b1bd-9ad96d408049.svg";
const imgMenu = "https://www.figma.com/api/mcp/asset/ed72990a-8c53-4fd4-b261-064950f6eb36.svg";
const imgDown1 = "https://www.figma.com/api/mcp/asset/196d25d0-1380-4bf3-a9aa-5b246a7d9f11.svg";
const imgPlay = "https://www.figma.com/api/mcp/asset/ddd5f049-cf8b-4b52-930b-f25ba886a74b.svg";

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

export default function Component02() {
  return (
    <div className="bg-[#111713] content-stretch flex flex-col items-start relative size-full" data-node-id="15:14" data-name="02 · Главная / компактная">
      <div className="bg-[#0d120f] content-stretch flex gap-[10px] h-[40px] items-center overflow-clip pl-[20px] relative shrink-0 w-[1100px]" data-node-id="15:256" data-name="Панель окна">
        <div className="relative shrink-0 size-[14px]" data-node-id="15:257" data-name="Золотая звезда">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:258">
          ASTRA LAUNCHER
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:259" data-name="Свободное пространство" />
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:260" data-name="Управление окном · min">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:261" data-name="Иконка · min">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMin} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:263" data-name="Управление окном · max">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:264" data-name="Иконка · max">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMax} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:266" data-name="Управление окном · close">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:267" data-name="Иконка · close">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-node-id="15:269" data-name="Область приложения">
        <div className="bg-[#111713] content-stretch flex flex-col gap-[8px] h-full items-start overflow-clip p-[16px] relative shrink-0 w-[72px]" data-node-id="15:270" data-name="Меню">
          <div className="h-[70px] relative shrink-0 w-[28px]" data-node-id="15:271" data-name="Бренд">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
          </div>
          <div className="bg-[#2b3023] content-stretch flex items-center overflow-clip p-[10px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:273" data-name="Главная">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:274" data-name="Иконка · home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip p-[10px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:276" data-name="Профили">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:277" data-name="Иконка · profiles">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfiles} />
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip p-[10px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:279" data-name="Моды и сборки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:280" data-name="Иконка · mods">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMods} />
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip p-[10px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:282" data-name="Ресурспаки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:283" data-name="Иконка · pack">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack1} />
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip p-[10px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:285" data-name="Шейдеры">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:286" data-name="Иконка · shader">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShader} />
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip p-[10px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:288" data-name="Аккаунты">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:289" data-name="Иконка · account">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAccount} />
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip p-[10px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:291" data-name="Новости">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:292" data-name="Иконка · news">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNews} />
            </div>
          </div>
          <div className="content-stretch flex items-center overflow-clip p-[10px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:294" data-name="Настройки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:295" data-name="Иконка · settings">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
            </div>
          </div>
          <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:297" data-name="Гибкая высота" />
          <div className="content-stretch flex items-start overflow-clip p-[12px] relative shrink-0 w-full" data-node-id="15:298" data-name="Загрузки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:299" data-name="Иконка · download">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDownload} />
            </div>
          </div>
          <div className="content-stretch flex items-start overflow-clip relative shrink-0" data-node-id="15:301" data-name="Версия и меню">
            <div className="relative shrink-0 size-[18px]" data-node-id="15:302" data-name="Иконка · menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </div>
          </div>
        </div>
        <div className="bg-[#111713] content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="15:304" data-name="Рабочая область">
          <div className="absolute h-[680px] left-0 top-0 w-[1028px]" data-node-id="15:305" data-name="Лес на рассвете · Стив">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img2} />
          </div>
          <div className="absolute bg-gradient-to-r from-[rgba(13,23,15,0.76)] h-[680px] left-0 to-[rgba(16,26,17,0.05)] top-0 via-[65%] via-[rgba(16,26,17,0.12)] w-[1028px]" data-node-id="15:306" data-name="Тень для читаемости" />
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[24px] relative shrink-0 w-full" data-node-id="15:307" data-name="Верхняя панель">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[11px] whitespace-nowrap" data-node-id="15:308">
              MINECRAFT JAVA
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:309" data-name="Свободное пространство" />
            <div className="bg-[#172019] content-stretch flex gap-[10px] items-center overflow-clip p-[8px] relative rounded-[4px] shrink-0" data-node-id="15:310" data-name="Сменить аккаунт">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 size-[30px]" data-node-id="15:311" data-name="Скин Стива">
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-0" data-node-id="15:312" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-0" data-node-id="15:313" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-0" data-node-id="15:314" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-0" data-node-id="15:315" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-0" data-node-id="15:316" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-0" data-node-id="15:317" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-0" data-node-id="15:318" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-0" data-node-id="15:319" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[3.75px]" data-node-id="15:320" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-[3.75px]" data-node-id="15:321" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-[3.75px]" data-node-id="15:322" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-[3.75px]" data-node-id="15:323" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-[3.75px]" data-node-id="15:324" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-[3.75px]" data-node-id="15:325" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-[3.75px]" data-node-id="15:326" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[3.75px]" data-node-id="15:327" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[7.5px]" data-node-id="15:328" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[3.75px] size-[3.75px] top-[7.5px]" data-node-id="15:329" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[7.5px]" data-node-id="15:330" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[7.5px]" data-node-id="15:331" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[7.5px]" data-node-id="15:332" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[7.5px]" data-node-id="15:333" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[22.5px] size-[3.75px] top-[7.5px]" data-node-id="15:334" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[7.5px]" data-node-id="15:335" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-0 size-[3.75px] top-[11.25px]" data-node-id="15:336" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[11.25px]" data-node-id="15:337" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[11.25px]" data-node-id="15:338" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[11.25px]" data-node-id="15:339" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[11.25px]" data-node-id="15:340" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[11.25px]" data-node-id="15:341" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[11.25px]" data-node-id="15:342" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[26.25px] size-[3.75px] top-[11.25px]" data-node-id="15:343" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[15px]" data-node-id="15:344" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[3.75px] size-[3.75px] top-[15px]" data-node-id="15:345" data-name="Пиксель" />
                <div className="absolute bg-white left-[7.5px] size-[3.75px] top-[15px]" data-node-id="15:346" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[15px]" data-node-id="15:347" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[15px]" data-node-id="15:348" data-name="Пиксель" />
                <div className="absolute bg-white left-[18.75px] size-[3.75px] top-[15px]" data-node-id="15:349" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[22.5px] size-[3.75px] top-[15px]" data-node-id="15:350" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[15px]" data-node-id="15:351" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[18.75px]" data-node-id="15:352" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[18.75px]" data-node-id="15:353" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[18.75px]" data-node-id="15:354" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[18.75px]" data-node-id="15:355" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[18.75px]" data-node-id="15:356" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[18.75px]" data-node-id="15:357" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[18.75px]" data-node-id="15:358" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[18.75px]" data-node-id="15:359" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[22.5px]" data-node-id="15:360" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[22.5px]" data-node-id="15:361" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[22.5px]" data-node-id="15:362" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[22.5px]" data-node-id="15:363" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[22.5px]" data-node-id="15:364" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[22.5px]" data-node-id="15:365" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[22.5px]" data-node-id="15:366" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[22.5px]" data-node-id="15:367" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[26.25px]" data-node-id="15:368" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[26.25px]" data-node-id="15:369" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[26.25px]" data-node-id="15:370" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[26.25px]" data-node-id="15:371" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[26.25px]" data-node-id="15:372" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[26.25px]" data-node-id="15:373" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[26.25px]" data-node-id="15:374" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[26.25px]" data-node-id="15:375" data-name="Пиксель" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[13px] whitespace-nowrap" data-node-id="15:376">
                Искатель
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="15:377" data-name="Иконка · down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown1} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pl-[32px] pt-[8px] relative w-full" data-node-id="15:379" data-name="Приветствие и запуск">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[11px] whitespace-nowrap" data-node-id="15:380">
              НОВОЕ ПРИКЛЮЧЕНИЕ ЖДЁТ
            </p>
            <div className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[#faf4e3] text-[38px] whitespace-nowrap" data-node-id="15:381">
              <p className="leading-[1.4] mb-0">Твой мир начинается</p>
              <p className="leading-[1.4]">со звезды</p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#d4dccb] text-[13px] whitespace-nowrap" data-node-id="15:382">
              Знакомые блоки. Бесконечные возможности.
            </p>
            <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:383" data-name="Воздух над запуском" />
            <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-[440px]" data-node-id="15:384" data-name="Запуск игры">
              <Component1 className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[12px] h-[140px] items-start px-[24px] py-[20px] relative rounded-[4px] shrink-0 w-[440px]" />
              <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="15:401" data-name="Действия профиля">
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Сменить профиль" />
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" />
              </div>
              <div className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center justify-center px-[24px] py-[19px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:406" data-name="Кнопка / Запуск">
                <div className="relative shrink-0 size-[20px]" data-node-id="I15:406;15:46" data-name="Иконка · play">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlay} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#111713] text-[16px] whitespace-nowrap" data-node-id="I15:406;15:48">
                  Открыть портал
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip p-[24px] relative shrink-0 w-full" data-node-id="15:410" data-name="Состояние игры">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a7c894] text-[10px] whitespace-nowrap" data-node-id="15:411">
              ●
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#e1e8d9] text-[11px] whitespace-nowrap" data-node-id="15:412">
              Всё готово к игре
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:413" data-name="Свободное пространство" />
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#d6dfcc] text-[11px] whitespace-pre" data-node-id="15:414">{`Скин: Стив  ·  Изменить в аккаунтах`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
