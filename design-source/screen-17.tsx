const imgPlay = "https://www.figma.com/api/mcp/asset/bcd9db0e-f307-4de0-a5ee-eecd8b979489.svg";
const img = "https://www.figma.com/api/mcp/asset/f2db9b66-4f7b-4798-86e8-a93512b0f5ff.svg";
const imgMin = "https://www.figma.com/api/mcp/asset/6e90085e-69b1-4651-b984-533e249db934.svg";
const imgMax = "https://www.figma.com/api/mcp/asset/22a43280-1bb1-4734-8d3d-598e62e40a8f.svg";
const imgClose = "https://www.figma.com/api/mcp/asset/97f23df2-d745-44f4-8fd4-d11e187a4018.svg";
const img1 = "https://www.figma.com/api/mcp/asset/39d41b01-60a6-4c3b-9113-97f566a6ad62.svg";
const imgHome = "https://www.figma.com/api/mcp/asset/d0f55c52-5512-4c36-80dc-e6268ada3d43.svg";
const imgProfiles = "https://www.figma.com/api/mcp/asset/220eaa91-267a-49f1-87a6-a62926d2cf03.svg";
const imgMods = "https://www.figma.com/api/mcp/asset/e7a57339-67e8-4da5-8824-c9ac98df2ef7.svg";
const imgPack = "https://www.figma.com/api/mcp/asset/709d1fdb-952d-4319-a861-fcb93236e255.svg";
const imgShader = "https://www.figma.com/api/mcp/asset/f742ca29-dde7-48a3-9041-88f1aa77fdbd.svg";
const imgAccount = "https://www.figma.com/api/mcp/asset/66aaaffa-4b62-4362-bd7e-47876819f14a.svg";
const imgNews = "https://www.figma.com/api/mcp/asset/2c10c287-83b3-4b86-9f08-1df16dcbf3cb.svg";
const imgSettings = "https://www.figma.com/api/mcp/asset/a24aa239-285f-43a5-98c0-52125e9c38f2.svg";
const imgDownload = "https://www.figma.com/api/mcp/asset/4cb7a95a-0fca-4d84-b8e5-a7db0f444967.svg";
const imgMenu = "https://www.figma.com/api/mcp/asset/8366bd28-7df2-41a7-97b8-505e2e3e17d8.svg";
const imgDown = "https://www.figma.com/api/mcp/asset/e0808db8-e4f5-4815-8e1b-f15b6178917b.svg";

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

export default function Component05() {
  return (
    <div className="bg-[#111713] content-stretch flex flex-col items-start relative size-full" data-node-id="15:17" data-name="05 · Моды и сборки">
      <div className="bg-[#0d120f] content-stretch flex gap-[10px] h-[40px] items-center overflow-clip pl-[20px] relative shrink-0 w-[1440px]" data-node-id="15:720" data-name="Панель окна">
        <div className="relative shrink-0 size-[14px]" data-node-id="15:721" data-name="Золотая звезда">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:722">
          ASTRA LAUNCHER
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:723" data-name="Свободное пространство" />
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:724" data-name="Управление окном · min">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:725" data-name="Иконка · min">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMin} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:727" data-name="Управление окном · max">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:728" data-name="Иконка · max">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMax} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:730" data-name="Управление окном · close">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:731" data-name="Иконка · close">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-node-id="15:733" data-name="Область приложения">
        <div className="bg-[#111713] content-stretch flex flex-col gap-[8px] h-full items-start overflow-clip p-[20px] relative shrink-0 w-[224px]" data-node-id="15:734" data-name="Меню">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip pb-[30px] pt-[12px] relative shrink-0" data-node-id="15:735" data-name="Бренд">
            <div className="relative shrink-0 size-[28px]" data-node-id="15:736" data-name="Золотая звезда">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
            <p className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[#f4f1e7] text-[27px] whitespace-nowrap" data-node-id="15:737">
              ASTRA
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:738" data-name="Главная">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:739" data-name="Иконка · home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:741">
              Главная
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:742" data-name="Профили">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:743" data-name="Иконка · profiles">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfiles} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:745">
              Профили
            </p>
          </div>
          <div className="bg-[#2b3023] content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:746" data-name="Моды и сборки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:747" data-name="Иконка · mods">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMods} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[13px] whitespace-nowrap" data-node-id="15:749">
              Моды и сборки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:750" data-name="Ресурспаки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:751" data-name="Иконка · pack">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:753">
              Ресурспаки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:754" data-name="Шейдеры">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:755" data-name="Иконка · shader">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShader} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:757">
              Шейдеры
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:758" data-name="Аккаунты">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:759" data-name="Иконка · account">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAccount} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:761">
              Аккаунты
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:762" data-name="Новости">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:763" data-name="Иконка · news">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNews} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:765">
              Новости
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:766" data-name="Настройки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:767" data-name="Иконка · settings">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:769">
              Настройки
            </p>
          </div>
          <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:770" data-name="Гибкая высота" />
          <div className="content-stretch flex gap-[12px] items-start overflow-clip p-[12px] relative shrink-0 w-full" data-node-id="15:771" data-name="Загрузки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:772" data-name="Иконка · download">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDownload} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:774">
              Загрузки
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-[163px]" data-node-id="15:775" data-name="Версия и меню">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:776">
              Astra 1.0.4
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:777" data-name="Свободное пространство" />
            <div className="relative shrink-0 size-[18px]" data-node-id="15:778" data-name="Иконка · menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </div>
          </div>
        </div>
        <div className="bg-[#111713] content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="15:780" data-name="Рабочая область">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[40px] relative shrink-0 w-full" data-node-id="15:781" data-name="Верхняя панель">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:782">
              Твой мир начинается со звезды
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:783" data-name="Свободное пространство" />
            <div className="bg-[#172019] content-stretch flex gap-[10px] items-center overflow-clip p-[8px] relative rounded-[4px] shrink-0" data-node-id="15:784" data-name="Сменить аккаунт">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 size-[30px]" data-node-id="15:785" data-name="Скин Стива">
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-0" data-node-id="15:786" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-0" data-node-id="15:787" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-0" data-node-id="15:788" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-0" data-node-id="15:789" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-0" data-node-id="15:790" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-0" data-node-id="15:791" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-0" data-node-id="15:792" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-0" data-node-id="15:793" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[3.75px]" data-node-id="15:794" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-[3.75px]" data-node-id="15:795" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-[3.75px]" data-node-id="15:796" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-[3.75px]" data-node-id="15:797" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-[3.75px]" data-node-id="15:798" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-[3.75px]" data-node-id="15:799" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-[3.75px]" data-node-id="15:800" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[3.75px]" data-node-id="15:801" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[7.5px]" data-node-id="15:802" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[3.75px] size-[3.75px] top-[7.5px]" data-node-id="15:803" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[7.5px]" data-node-id="15:804" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[7.5px]" data-node-id="15:805" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[7.5px]" data-node-id="15:806" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[7.5px]" data-node-id="15:807" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[22.5px] size-[3.75px] top-[7.5px]" data-node-id="15:808" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[7.5px]" data-node-id="15:809" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-0 size-[3.75px] top-[11.25px]" data-node-id="15:810" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[11.25px]" data-node-id="15:811" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[11.25px]" data-node-id="15:812" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[11.25px]" data-node-id="15:813" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[11.25px]" data-node-id="15:814" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[11.25px]" data-node-id="15:815" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[11.25px]" data-node-id="15:816" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[26.25px] size-[3.75px] top-[11.25px]" data-node-id="15:817" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[15px]" data-node-id="15:818" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[3.75px] size-[3.75px] top-[15px]" data-node-id="15:819" data-name="Пиксель" />
                <div className="absolute bg-white left-[7.5px] size-[3.75px] top-[15px]" data-node-id="15:820" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[15px]" data-node-id="15:821" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[15px]" data-node-id="15:822" data-name="Пиксель" />
                <div className="absolute bg-white left-[18.75px] size-[3.75px] top-[15px]" data-node-id="15:823" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[22.5px] size-[3.75px] top-[15px]" data-node-id="15:824" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[15px]" data-node-id="15:825" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[18.75px]" data-node-id="15:826" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[18.75px]" data-node-id="15:827" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[18.75px]" data-node-id="15:828" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[18.75px]" data-node-id="15:829" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[18.75px]" data-node-id="15:830" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[18.75px]" data-node-id="15:831" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[18.75px]" data-node-id="15:832" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[18.75px]" data-node-id="15:833" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[22.5px]" data-node-id="15:834" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[22.5px]" data-node-id="15:835" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[22.5px]" data-node-id="15:836" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[22.5px]" data-node-id="15:837" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[22.5px]" data-node-id="15:838" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[22.5px]" data-node-id="15:839" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[22.5px]" data-node-id="15:840" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[22.5px]" data-node-id="15:841" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[26.25px]" data-node-id="15:842" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[26.25px]" data-node-id="15:843" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[26.25px]" data-node-id="15:844" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[26.25px]" data-node-id="15:845" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[26.25px]" data-node-id="15:846" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[26.25px]" data-node-id="15:847" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[26.25px]" data-node-id="15:848" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[26.25px]" data-node-id="15:849" data-name="Пиксель" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[13px] whitespace-nowrap" data-node-id="15:850">
                Искатель
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="15:851" data-name="Иконка · down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pb-[40px] pt-[16px] px-[40px] relative w-full" data-node-id="15:853" data-name="Содержимое экрана">
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="15:1496" data-name="Заголовок экрана">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start leading-[1.4] min-w-px relative whitespace-nowrap" data-node-id="15:1497" data-name="Название">
                <p className="font-['Pixelify_Sans:SemiBold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[36px]" data-node-id="15:1498">
                  Моды и сборки
                </p>
                <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#a3aea1] text-[13px]" data-node-id="15:1499">
                  Добавь своему приключению новые возможности.
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1500" data-name="Поиск и источник">
              <div className="[word-break:break-word] bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] font-['Inter:Regular'] font-normal gap-[10px] items-start leading-[1.4] min-w-px not-italic p-[13px] relative rounded-[4px] whitespace-nowrap" data-node-id="15:1501" data-name="Поиск модов">
                <p className="relative shrink-0 text-[#e8bf65] text-[20px]" data-node-id="15:1502">
                  ⌕
                </p>
                <p className="relative shrink-0 text-[#a3aea1] text-[14px]" data-node-id="15:1503">
                  Название мода или автор
                </p>
              </div>
              <Component1 className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center px-[24px] py-[16px] relative rounded-[4px] shrink-0" propValue="Modrinth" propValue1={false} />
              <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="CurseForge" />
            </div>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1510" data-name="Фильтры каталога">
              <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Версия: 1.21.1 ⌄" />
              <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Fabric ⌄" />
              <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Категории ⌄" />
              <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Совместимые ✓" />
              <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1519" data-name="Гибкий отступ" />
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1520">
                По популярности ⌄
              </p>
            </div>
            <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1521" data-name="Число результатов">
              <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1522">
                Подобрано для «Моё приключение»
              </p>
              <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1523" data-name="Гибкий отступ" />
              <div className="bg-[#283127] content-stretch flex items-start px-[10px] py-[7px] relative rounded-[3px] shrink-0" data-node-id="15:1524" data-name="Установлено: 24">
                <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#9abb9b] text-[11px] whitespace-nowrap" data-node-id="15:1525">
                  Установлено: 24
                </p>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="15:1526" data-name="Ряд модов 1">
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px px-[20px] py-[18px] relative rounded-[4px]" data-node-id="15:1527" data-name="Sodium">
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1528" data-name="Мод">
                  <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[42px]" data-node-id="15:1529" data-name="Знак · S">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1530">
                      S
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1531" data-name="Название мода">
                    <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[17px]" data-node-id="15:1532">
                      Sodium
                    </p>
                    <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[11px]" data-node-id="15:1533">
                      Fabric · 1.21.1
                    </p>
                  </div>
                </div>
                <div className="bg-[#283127] content-stretch flex items-start px-[10px] py-[7px] relative rounded-[3px] shrink-0" data-node-id="15:1534" data-name="Оптимизация">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1535">
                    Оптимизация
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#a3aea1] text-[12px] w-[min-content]" data-node-id="15:1536">
                  Оптимизация графики без потери красоты.
                </p>
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1537" data-name="Установка">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1538">
                    Из Modrinth
                  </p>
                  <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1539" data-name="Гибкий отступ" />
                  <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Установлен" />
                </div>
              </div>
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px px-[20px] py-[18px] relative rounded-[4px]" data-node-id="15:1542" data-name="Iris Shaders">
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1543" data-name="Мод">
                  <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[42px]" data-node-id="15:1544" data-name="Знак · I">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1545">
                      I
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1546" data-name="Название мода">
                    <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[17px]" data-node-id="15:1547">
                      Iris Shaders
                    </p>
                    <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[11px]" data-node-id="15:1548">
                      Fabric · 1.21.1
                    </p>
                  </div>
                </div>
                <div className="bg-[#283127] content-stretch flex items-start px-[10px] py-[7px] relative rounded-[3px] shrink-0" data-node-id="15:1549" data-name="Графика">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1550">
                    Графика
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#a3aea1] text-[12px] w-[min-content]" data-node-id="15:1551">
                  Шейдеры и новый свет для твоих миров.
                </p>
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1552" data-name="Установка">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1553">
                    Из Modrinth
                  </p>
                  <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1554" data-name="Гибкий отступ" />
                  <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Установить" />
                </div>
              </div>
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px px-[20px] py-[18px] relative rounded-[4px]" data-node-id="15:1558" data-name="Lithium">
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1559" data-name="Мод">
                  <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[42px]" data-node-id="15:1560" data-name="Знак · L">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#b8bbd4] text-[24px] whitespace-nowrap" data-node-id="15:1561">
                      L
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1562" data-name="Название мода">
                    <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[17px]" data-node-id="15:1563">
                      Lithium
                    </p>
                    <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[11px]" data-node-id="15:1564">
                      Fabric · 1.21.1
                    </p>
                  </div>
                </div>
                <div className="bg-[#283127] content-stretch flex items-start px-[10px] py-[7px] relative rounded-[3px] shrink-0" data-node-id="15:1565" data-name="Оптимизация">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1566">
                    Оптимизация
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#a3aea1] text-[12px] w-[min-content]" data-node-id="15:1567">
                  Быстрее физика, мобы и генерация мира.
                </p>
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1568" data-name="Установка">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1569">
                    Из Modrinth
                  </p>
                  <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1570" data-name="Гибкий отступ" />
                  <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Установить" />
                </div>
              </div>
            </div>
            <div className="content-stretch flex gap-[16px] items-center relative shrink-0 w-full" data-node-id="15:1557" data-name="Ряд модов 2">
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px px-[20px] py-[18px] relative rounded-[4px]" data-node-id="15:1573" data-name="Jade">
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1574" data-name="Мод">
                  <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[42px]" data-node-id="15:1575" data-name="Знак · J">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#b8bbd4] text-[24px] whitespace-nowrap" data-node-id="15:1576">
                      J
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1577" data-name="Название мода">
                    <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[17px]" data-node-id="15:1578">
                      Jade
                    </p>
                    <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[11px]" data-node-id="15:1579">
                      Fabric · 1.21.1
                    </p>
                  </div>
                </div>
                <div className="bg-[#283127] content-stretch flex items-start px-[10px] py-[7px] relative rounded-[3px] shrink-0" data-node-id="15:1580" data-name="Интерфейс">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1581">
                    Интерфейс
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#a3aea1] text-[12px] w-[min-content]" data-node-id="15:1582">
                  Узнай, на какой блок ты смотришь.
                </p>
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1583" data-name="Установка">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1584">
                    Из Modrinth
                  </p>
                  <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1585" data-name="Гибкий отступ" />
                  <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Установить" />
                </div>
              </div>
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px px-[20px] py-[18px] relative rounded-[4px]" data-node-id="15:1589" data-name="Mod Menu">
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1590" data-name="Мод">
                  <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[42px]" data-node-id="15:1591" data-name="Знак · M">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1592">
                      M
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1593" data-name="Название мода">
                    <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[17px]" data-node-id="15:1594">
                      Mod Menu
                    </p>
                    <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[11px]" data-node-id="15:1595">
                      Fabric · 1.21.1
                    </p>
                  </div>
                </div>
                <div className="bg-[#283127] content-stretch flex items-start px-[10px] py-[7px] relative rounded-[3px] shrink-0" data-node-id="15:1596" data-name="Утилиты">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1597">
                    Утилиты
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#a3aea1] text-[12px] w-[min-content]" data-node-id="15:1598">
                  Все настройки модов в одном месте.
                </p>
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1599" data-name="Установка">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1600">
                    Из Modrinth
                  </p>
                  <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1601" data-name="Гибкий отступ" />
                  <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Установлен" />
                </div>
              </div>
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[12px] items-start min-w-px px-[20px] py-[18px] relative rounded-[4px]" data-node-id="15:1604" data-name="FerriteCore">
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1605" data-name="Мод">
                  <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[42px]" data-node-id="15:1606" data-name="Знак · F">
                    <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1607">
                      F
                    </p>
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[2px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1608" data-name="Название мода">
                    <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[17px]" data-node-id="15:1609">
                      FerriteCore
                    </p>
                    <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[11px]" data-node-id="15:1610">
                      Fabric · 1.21.1
                    </p>
                  </div>
                </div>
                <div className="bg-[#283127] content-stretch flex items-start px-[10px] py-[7px] relative rounded-[3px] shrink-0" data-node-id="15:1611" data-name="Оптимизация">
                  <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1612">
                    Оптимизация
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] min-w-full not-italic relative shrink-0 text-[#a3aea1] text-[12px] w-[min-content]" data-node-id="15:1613">
                  Меньше памяти. Больше приключений.
                </p>
                <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1614" data-name="Установка">
                  <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1615">
                    Из Modrinth
                  </p>
                  <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1616" data-name="Гибкий отступ" />
                  <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Установить" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
