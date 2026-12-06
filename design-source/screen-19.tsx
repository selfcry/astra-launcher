const img = "https://www.figma.com/api/mcp/asset/fb7bd4cf-db44-4a5d-bf62-eaf824b69de8.svg";
const imgMin = "https://www.figma.com/api/mcp/asset/09b4d7c2-c3aa-4ab8-99a9-78d400d6911c.svg";
const imgMax = "https://www.figma.com/api/mcp/asset/78cd390e-b45d-4212-8ba0-fbcd41beb64c.svg";
const imgClose = "https://www.figma.com/api/mcp/asset/4ad35f34-bef2-4ce4-9246-47e0776243ac.svg";
const img1 = "https://www.figma.com/api/mcp/asset/68cea280-1d71-4b6a-b86f-653b3d9dcaf1.svg";
const imgHome = "https://www.figma.com/api/mcp/asset/cee740ef-e76c-441d-a3ee-d86f912098f6.svg";
const imgProfiles = "https://www.figma.com/api/mcp/asset/9892b4a9-d7f8-41ee-a818-cfac9cb888d5.svg";
const imgMods = "https://www.figma.com/api/mcp/asset/0ebea84c-0d63-4be7-a86c-c2e536b24599.svg";
const imgPack = "https://www.figma.com/api/mcp/asset/92fbb07b-9257-4316-9938-59ae3f840f73.svg";
const imgShader = "https://www.figma.com/api/mcp/asset/9acb73f8-1a37-448e-9bdf-79eaad10ab9d.svg";
const imgAccount = "https://www.figma.com/api/mcp/asset/915446ad-989a-4434-a681-9c97c0a73467.svg";
const imgNews = "https://www.figma.com/api/mcp/asset/e5d4f3e3-d72e-40fb-887d-8a2057b3c1bb.svg";
const imgSettings = "https://www.figma.com/api/mcp/asset/2555ea14-21e0-4e08-b5d6-032e61bfab56.svg";
const imgDownload = "https://www.figma.com/api/mcp/asset/af0d76c4-3c22-4ac6-b24b-6add651e382e.svg";
const imgMenu = "https://www.figma.com/api/mcp/asset/9fb0537d-123b-4f12-a340-f594718d7ebf.svg";
const imgDown = "https://www.figma.com/api/mcp/asset/c0786afd-7990-40dc-8d09-3ca5fc838acd.svg";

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

export default function Component07() {
  return (
    <div className="bg-[#111713] content-stretch flex flex-col items-start relative size-full" data-node-id="15:19" data-name="07 · Загрузка">
      <div className="bg-[#0d120f] content-stretch flex gap-[10px] h-[40px] items-center overflow-clip pl-[20px] relative shrink-0 w-[1440px]" data-node-id="15:988" data-name="Панель окна">
        <div className="relative shrink-0 size-[14px]" data-node-id="15:989" data-name="Золотая звезда">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:990">
          ASTRA LAUNCHER
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:991" data-name="Свободное пространство" />
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:992" data-name="Управление окном · min">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:993" data-name="Иконка · min">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMin} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:995" data-name="Управление окном · max">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:996" data-name="Иконка · max">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMax} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:998" data-name="Управление окном · close">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:999" data-name="Иконка · close">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-node-id="15:1001" data-name="Область приложения">
        <div className="bg-[#111713] content-stretch flex flex-col gap-[8px] h-full items-start overflow-clip p-[20px] relative shrink-0 w-[224px]" data-node-id="15:1002" data-name="Меню">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip pb-[30px] pt-[12px] relative shrink-0" data-node-id="15:1003" data-name="Бренд">
            <div className="relative shrink-0 size-[28px]" data-node-id="15:1004" data-name="Золотая звезда">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
            <p className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[#f4f1e7] text-[27px] whitespace-nowrap" data-node-id="15:1005">
              ASTRA
            </p>
          </div>
          <div className="bg-[#2b3023] content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1006" data-name="Главная">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1007" data-name="Иконка · home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[13px] whitespace-nowrap" data-node-id="15:1009">
              Главная
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1010" data-name="Профили">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1011" data-name="Иконка · profiles">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfiles} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1013">
              Профили
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1014" data-name="Моды и сборки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1015" data-name="Иконка · mods">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMods} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1017">
              Моды и сборки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1018" data-name="Ресурспаки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1019" data-name="Иконка · pack">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1021">
              Ресурспаки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1022" data-name="Шейдеры">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1023" data-name="Иконка · shader">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShader} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1025">
              Шейдеры
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1026" data-name="Аккаунты">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1027" data-name="Иконка · account">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAccount} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1029">
              Аккаунты
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1030" data-name="Новости">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1031" data-name="Иконка · news">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNews} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1033">
              Новости
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1034" data-name="Настройки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1035" data-name="Иконка · settings">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1037">
              Настройки
            </p>
          </div>
          <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:1038" data-name="Гибкая высота" />
          <div className="content-stretch flex gap-[12px] items-start overflow-clip p-[12px] relative shrink-0 w-full" data-node-id="15:1039" data-name="Загрузки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:1040" data-name="Иконка · download">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDownload} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[13px] whitespace-nowrap" data-node-id="15:1042">
              Загрузки
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-[163px]" data-node-id="15:1043" data-name="Версия и меню">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[11px] whitespace-nowrap" data-node-id="15:1044">
              Astra 1.0.4
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1045" data-name="Свободное пространство" />
            <div className="relative shrink-0 size-[18px]" data-node-id="15:1046" data-name="Иконка · menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </div>
          </div>
        </div>
        <div className="bg-[#111713] content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="15:1048" data-name="Рабочая область">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[40px] relative shrink-0 w-full" data-node-id="15:1049" data-name="Верхняя панель">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1050">
              Твой мир начинается со звезды
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1051" data-name="Свободное пространство" />
            <div className="bg-[#172019] content-stretch flex gap-[10px] items-center overflow-clip p-[8px] relative rounded-[4px] shrink-0" data-node-id="15:1052" data-name="Сменить аккаунт">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 size-[30px]" data-node-id="15:1053" data-name="Скин Стива">
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-0" data-node-id="15:1054" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-0" data-node-id="15:1055" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-0" data-node-id="15:1056" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-0" data-node-id="15:1057" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-0" data-node-id="15:1058" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-0" data-node-id="15:1059" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-0" data-node-id="15:1060" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-0" data-node-id="15:1061" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[3.75px]" data-node-id="15:1062" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-[3.75px]" data-node-id="15:1063" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-[3.75px]" data-node-id="15:1064" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-[3.75px]" data-node-id="15:1065" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-[3.75px]" data-node-id="15:1066" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-[3.75px]" data-node-id="15:1067" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-[3.75px]" data-node-id="15:1068" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[3.75px]" data-node-id="15:1069" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[7.5px]" data-node-id="15:1070" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[3.75px] size-[3.75px] top-[7.5px]" data-node-id="15:1071" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[7.5px]" data-node-id="15:1072" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[7.5px]" data-node-id="15:1073" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[7.5px]" data-node-id="15:1074" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[7.5px]" data-node-id="15:1075" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[22.5px] size-[3.75px] top-[7.5px]" data-node-id="15:1076" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[7.5px]" data-node-id="15:1077" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-0 size-[3.75px] top-[11.25px]" data-node-id="15:1078" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[11.25px]" data-node-id="15:1079" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[11.25px]" data-node-id="15:1080" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[11.25px]" data-node-id="15:1081" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[11.25px]" data-node-id="15:1082" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[11.25px]" data-node-id="15:1083" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[11.25px]" data-node-id="15:1084" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[26.25px] size-[3.75px] top-[11.25px]" data-node-id="15:1085" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[15px]" data-node-id="15:1086" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[3.75px] size-[3.75px] top-[15px]" data-node-id="15:1087" data-name="Пиксель" />
                <div className="absolute bg-white left-[7.5px] size-[3.75px] top-[15px]" data-node-id="15:1088" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[15px]" data-node-id="15:1089" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[15px]" data-node-id="15:1090" data-name="Пиксель" />
                <div className="absolute bg-white left-[18.75px] size-[3.75px] top-[15px]" data-node-id="15:1091" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[22.5px] size-[3.75px] top-[15px]" data-node-id="15:1092" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[15px]" data-node-id="15:1093" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[18.75px]" data-node-id="15:1094" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[18.75px]" data-node-id="15:1095" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[18.75px]" data-node-id="15:1096" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[18.75px]" data-node-id="15:1097" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[18.75px]" data-node-id="15:1098" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[18.75px]" data-node-id="15:1099" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[18.75px]" data-node-id="15:1100" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[18.75px]" data-node-id="15:1101" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[22.5px]" data-node-id="15:1102" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[22.5px]" data-node-id="15:1103" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[22.5px]" data-node-id="15:1104" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[22.5px]" data-node-id="15:1105" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[22.5px]" data-node-id="15:1106" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[22.5px]" data-node-id="15:1107" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[22.5px]" data-node-id="15:1108" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[22.5px]" data-node-id="15:1109" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[26.25px]" data-node-id="15:1110" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[26.25px]" data-node-id="15:1111" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[26.25px]" data-node-id="15:1112" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[26.25px]" data-node-id="15:1113" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[26.25px]" data-node-id="15:1114" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[26.25px]" data-node-id="15:1115" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[26.25px]" data-node-id="15:1116" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[26.25px]" data-node-id="15:1117" data-name="Пиксель" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[13px] whitespace-nowrap" data-node-id="15:1118">
                Искатель
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="15:1119" data-name="Иконка · down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[24px] items-start min-h-px overflow-clip pb-[40px] pt-[16px] px-[40px] relative w-full" data-node-id="15:1121" data-name="Содержимое экрана">
            <div className="content-stretch flex items-center relative shrink-0 w-full" data-node-id="15:1668" data-name="Заголовок экрана">
              <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start leading-[1.4] min-w-px relative whitespace-nowrap" data-node-id="15:1669" data-name="Название">
                <p className="font-['Pixelify_Sans:SemiBold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[36px]" data-node-id="15:1670">
                  Открываем портал
                </p>
                <p className="font-['Inter:Regular'] font-normal not-italic relative shrink-0 text-[#a3aea1] text-[13px]" data-node-id="15:1671">
                  Подготавливаем «Моё приключение» к запуску.
                </p>
              </div>
            </div>
            <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[24px] items-start p-[32px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:1672" data-name="Загрузка файлов">
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1673" data-name="Статус загрузки">
                <div className="bg-[#2b3428] content-stretch flex items-center justify-center relative rounded-[4px] shrink-0 size-[64px]" data-node-id="15:1674" data-name="Знак · ↓">
                  <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[24px] whitespace-nowrap" data-node-id="15:1675">
                    ↓
                  </p>
                </div>
                <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[6px] items-start leading-[1.4] min-w-px not-italic relative whitespace-nowrap" data-node-id="15:1676" data-name="Текущий этап">
                  <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[24px]" data-node-id="15:1677">
                    Загружаем файлы игры
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[13px]" data-node-id="15:1678">
                    Minecraft 1.21.1 · Fabric · 24 мода
                  </p>
                </div>
                <p className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[#e8bf65] text-[42px] whitespace-nowrap" data-node-id="15:1679">
                  67%
                </p>
              </div>
              <div className="bg-[#303a30] content-stretch flex h-[8px] items-start relative rounded-[2px] shrink-0 w-full" data-node-id="15:1680" data-name="Шкала прогресса">
                <div className="bg-[#e8bf65] h-[8px] relative rounded-[2px] shrink-0 w-[716.9px]" data-node-id="15:1681" data-name="Завершено 67%" />
              </div>
              <div className="[word-break:break-word] content-stretch flex gap-[12px] items-center leading-[1.4] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="15:1682" data-name="Статистика">
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="15:1683" data-name="Загружено">
                  <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[20px]" data-node-id="15:1684">
                    824 МБ / 1,23 ГБ
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px]" data-node-id="15:1685">
                    Загружено
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="15:1686" data-name="Скорость">
                  <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[20px]" data-node-id="15:1687">
                    18,4 МБ/с
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px]" data-node-id="15:1688">
                    Скорость
                  </p>
                </div>
                <div className="content-stretch flex flex-[1_0_0] flex-col gap-[4px] items-start min-w-px relative" data-node-id="15:1689" data-name="Осталось">
                  <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[20px]" data-node-id="15:1690">
                    ≈ 22 сек
                  </p>
                  <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px]" data-node-id="15:1691">
                    Осталось
                  </p>
                </div>
              </div>
              <div className="[word-break:break-word] bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[8px] items-start leading-[1.4] not-italic p-[16px] relative rounded-[4px] shrink-0 w-full whitespace-nowrap" data-node-id="15:1692" data-name="Текущий файл">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#a3aea1] text-[10px]" data-node-id="15:1693">
                  ТЕКУЩИЙ ФАЙЛ
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#f4f1e7] text-[13px]" data-node-id="15:1694">
                  assets / objects / 5d / 5d7c0e…9a2f.ogg
                </p>
              </div>
              <div className="content-stretch flex gap-[12px] items-center relative shrink-0 w-full" data-node-id="15:1695" data-name="Управление загрузкой">
                <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-nowrap" data-node-id="15:1696">
                  Загрузка продолжится с этого места.
                </p>
                <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:1697" data-name="Гибкий отступ" />
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Отменить загрузку" />
              </div>
            </div>
            <div className="[word-break:break-word] content-stretch flex gap-[16px] items-center leading-[1.4] not-italic relative shrink-0 w-full whitespace-nowrap" data-node-id="15:1700" data-name="Этапы подготовки">
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[20px] relative rounded-[4px]" data-node-id="15:1701" data-name="Проверка профиля">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#a3aea1] text-[24px]" data-node-id="15:1702">
                  ✓
                </p>
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[15px]" data-node-id="15:1703">
                  Проверка профиля
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px]" data-node-id="15:1704">
                  Файлы проверены
                </p>
              </div>
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[20px] relative rounded-[4px]" data-node-id="15:1705" data-name="Загрузка">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#e8bf65] text-[24px]" data-node-id="15:1706">
                  02
                </p>
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[15px]" data-node-id="15:1707">
                  Загрузка
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px]" data-node-id="15:1708">
                  Скачиваем ресурсы
                </p>
              </div>
              <div className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-[1_0_0] flex-col gap-[10px] items-start min-w-px p-[20px] relative rounded-[4px]" data-node-id="15:1709" data-name="Запуск игры">
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#a3aea1] text-[24px]" data-node-id="15:1710">
                  03
                </p>
                <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#f4f1e7] text-[15px]" data-node-id="15:1711">
                  Запуск игры
                </p>
                <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#a3aea1] text-[12px]" data-node-id="15:1712">
                  Почти у цели
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
