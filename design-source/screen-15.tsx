const img2 = "https://www.figma.com/api/mcp/asset/100ead0a-5dfd-49c4-aecd-06b0c5f67eb5.png";
const img = "https://www.figma.com/api/mcp/asset/7aef28d7-490b-428c-a359-6230144a9e68.svg";
const imgMin = "https://www.figma.com/api/mcp/asset/55a35477-5ce3-4c0a-a6b0-e001490a4745.svg";
const imgMax = "https://www.figma.com/api/mcp/asset/88df661b-8670-4c71-89a6-72d48d9057d1.svg";
const imgClose = "https://www.figma.com/api/mcp/asset/170ef279-4af3-4b90-a918-7597c49c9348.svg";
const img1 = "https://www.figma.com/api/mcp/asset/f0edbc4f-1a1a-471f-834e-e8209c577ce2.svg";
const imgHome = "https://www.figma.com/api/mcp/asset/07a03673-240d-42f6-a8e0-9210254379bf.svg";
const imgProfiles = "https://www.figma.com/api/mcp/asset/38fae777-508d-4016-86ad-92d47dc982d9.svg";
const imgMods = "https://www.figma.com/api/mcp/asset/347f77c6-1efa-4e6f-ad44-9ea6ac81c34b.svg";
const imgPack = "https://www.figma.com/api/mcp/asset/b2445613-b389-46fd-9474-0bdfd53c95a1.svg";
const imgShader = "https://www.figma.com/api/mcp/asset/13f24d9e-4df2-4e63-8a83-9ba31301842a.svg";
const imgAccount = "https://www.figma.com/api/mcp/asset/7fdb8881-a4d4-4554-b56d-db081fe99614.svg";
const imgNews = "https://www.figma.com/api/mcp/asset/15b24830-3c6d-4bcf-9900-48891bee31c0.svg";
const imgSettings = "https://www.figma.com/api/mcp/asset/d49f7314-e119-43f8-a7ac-fa1f2be3fcd0.svg";
const imgDownload = "https://www.figma.com/api/mcp/asset/d70d70a5-49a4-4f4f-9885-9e1a4e8132ce.svg";
const imgMenu = "https://www.figma.com/api/mcp/asset/a6190c1a-0609-485f-ba09-8ae17f2f3e75.svg";
const imgDown = "https://www.figma.com/api/mcp/asset/06a029b8-5b1f-4f93-9def-59e8d74a1bcb.svg";
const imgPack1 = "https://www.figma.com/api/mcp/asset/ca7e0c5e-6e4c-410a-b6e2-e2c7337eb00f.svg";
const imgDown1 = "https://www.figma.com/api/mcp/asset/a48fcf19-f1fc-4782-b1c2-26e0237fa9f5.svg";
const imgPlay = "https://www.figma.com/api/mcp/asset/67ea7a68-f9fe-4cb0-ad2d-4af69eeb33d9.svg";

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

export default function Component03() {
  return (
    <div className="bg-[#f3f0e7] content-stretch flex flex-col items-start relative size-full" data-node-id="15:15" data-name="03 · Главная / светлая">
      <div className="bg-[#e7e4da] content-stretch flex gap-[10px] h-[40px] items-center overflow-clip pl-[20px] relative shrink-0 w-[1440px]" data-node-id="15:415" data-name="Панель окна">
        <div className="relative shrink-0 size-[14px]" data-node-id="15:416" data-name="Золотая звезда">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={img} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[11px] whitespace-nowrap" data-node-id="15:417">
          ASTRA LAUNCHER
        </p>
        <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:418" data-name="Свободное пространство" />
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:419" data-name="Управление окном · min">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:420" data-name="Иконка · min">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMin} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:422" data-name="Управление окном · max">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:423" data-name="Иконка · max">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMax} />
          </div>
        </div>
        <div className="content-stretch flex items-start overflow-clip p-[14px] relative shrink-0" data-node-id="15:425" data-name="Управление окном · close">
          <div className="relative shrink-0 size-[14px]" data-node-id="15:426" data-name="Иконка · close">
            <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgClose} />
          </div>
        </div>
      </div>
      <div className="content-stretch flex flex-[1_0_0] items-start min-h-px overflow-clip relative w-full" data-node-id="15:428" data-name="Область приложения">
        <div className="bg-[#eae7dd] content-stretch flex flex-col gap-[8px] h-full items-start overflow-clip p-[20px] relative shrink-0 w-[224px]" data-node-id="15:429" data-name="Меню">
          <div className="content-stretch flex gap-[12px] items-center overflow-clip pb-[30px] pt-[12px] relative shrink-0" data-node-id="15:430" data-name="Бренд">
            <div className="relative shrink-0 size-[28px]" data-node-id="15:431" data-name="Золотая звезда">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={img1} />
            </div>
            <p className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[#252c24] text-[27px] whitespace-nowrap" data-node-id="15:432">
              ASTRA
            </p>
          </div>
          <div className="bg-[#dcd6c5] content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:433" data-name="Главная">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:434" data-name="Иконка · home">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgHome} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#684b11] text-[13px] whitespace-nowrap" data-node-id="15:436">
              Главная
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:437" data-name="Профили">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:438" data-name="Иконка · profiles">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgProfiles} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[13px] whitespace-nowrap" data-node-id="15:440">
              Профили
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:441" data-name="Моды и сборки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:442" data-name="Иконка · mods">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMods} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[13px] whitespace-nowrap" data-node-id="15:444">
              Моды и сборки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:445" data-name="Ресурспаки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:446" data-name="Иконка · pack">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[13px] whitespace-nowrap" data-node-id="15:448">
              Ресурспаки
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:449" data-name="Шейдеры">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:450" data-name="Иконка · shader">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgShader} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[13px] whitespace-nowrap" data-node-id="15:452">
              Шейдеры
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:453" data-name="Аккаунты">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:454" data-name="Иконка · account">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAccount} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[13px] whitespace-nowrap" data-node-id="15:456">
              Аккаунты
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:457" data-name="Новости">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:458" data-name="Иконка · news">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgNews} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[13px] whitespace-nowrap" data-node-id="15:460">
              Новости
            </p>
          </div>
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[12px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:461" data-name="Настройки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:462" data-name="Иконка · settings">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgSettings} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[13px] whitespace-nowrap" data-node-id="15:464">
              Настройки
            </p>
          </div>
          <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:465" data-name="Гибкая высота" />
          <div className="content-stretch flex gap-[12px] items-start overflow-clip p-[12px] relative shrink-0 w-full" data-node-id="15:466" data-name="Загрузки">
            <div className="relative shrink-0 size-[20px]" data-node-id="15:467" data-name="Иконка · download">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDownload} />
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[13px] whitespace-nowrap" data-node-id="15:469">
              Загрузки
            </p>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0 w-[163px]" data-node-id="15:470" data-name="Версия и меню">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#656e60] text-[11px] whitespace-nowrap" data-node-id="15:471">
              Astra 1.0.4
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:472" data-name="Свободное пространство" />
            <div className="relative shrink-0 size-[18px]" data-node-id="15:473" data-name="Иконка · menu">
              <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgMenu} />
            </div>
          </div>
        </div>
        <div className="bg-[#f3f0e7] content-stretch flex flex-[1_0_0] flex-col h-full items-start min-w-px overflow-clip relative" data-node-id="15:475" data-name="Рабочая область">
          <div className="absolute h-[860px] left-0 top-0 w-[1216px]" data-node-id="15:476" data-name="Лес на рассвете · Стив">
            <img alt="" className="absolute inset-0 max-w-none object-cover pointer-events-none size-full" src={img2} />
          </div>
          <div className="absolute bg-gradient-to-r from-[rgba(13,23,15,0.3)] h-[860px] left-0 to-[rgba(16,26,17,0.05)] top-0 via-[65%] via-[rgba(16,26,17,0.12)] w-[1216px]" data-node-id="15:477" data-name="Тень для читаемости" />
          <div className="content-stretch flex gap-[12px] items-center overflow-clip p-[40px] relative shrink-0 w-full" data-node-id="15:478" data-name="Верхняя панель">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[11px] whitespace-nowrap" data-node-id="15:479">
              MINECRAFT JAVA
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:480" data-name="Свободное пространство" />
            <div className="bg-[#f3f0e7] content-stretch flex gap-[10px] items-center overflow-clip p-[8px] relative rounded-[4px] shrink-0" data-node-id="15:481" data-name="Сменить аккаунт">
              <div className="content-stretch flex flex-col items-start overflow-clip relative shrink-0 size-[30px]" data-node-id="15:482" data-name="Скин Стива">
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-0" data-node-id="15:483" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-0" data-node-id="15:484" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-0" data-node-id="15:485" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-0" data-node-id="15:486" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-0" data-node-id="15:487" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-0" data-node-id="15:488" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-0" data-node-id="15:489" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-0" data-node-id="15:490" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[3.75px]" data-node-id="15:491" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[3.75px] size-[3.75px] top-[3.75px]" data-node-id="15:492" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[7.5px] size-[3.75px] top-[3.75px]" data-node-id="15:493" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[11.25px] size-[3.75px] top-[3.75px]" data-node-id="15:494" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[15px] size-[3.75px] top-[3.75px]" data-node-id="15:495" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[18.75px] size-[3.75px] top-[3.75px]" data-node-id="15:496" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[22.5px] size-[3.75px] top-[3.75px]" data-node-id="15:497" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[3.75px]" data-node-id="15:498" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-0 size-[3.75px] top-[7.5px]" data-node-id="15:499" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[3.75px] size-[3.75px] top-[7.5px]" data-node-id="15:500" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[7.5px]" data-node-id="15:501" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[7.5px]" data-node-id="15:502" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[7.5px]" data-node-id="15:503" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[7.5px]" data-node-id="15:504" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[22.5px] size-[3.75px] top-[7.5px]" data-node-id="15:505" data-name="Пиксель" />
                <div className="absolute bg-[#473225] left-[26.25px] size-[3.75px] top-[7.5px]" data-node-id="15:506" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-0 size-[3.75px] top-[11.25px]" data-node-id="15:507" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[11.25px]" data-node-id="15:508" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[11.25px]" data-node-id="15:509" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[11.25px]" data-node-id="15:510" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[11.25px]" data-node-id="15:511" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[11.25px]" data-node-id="15:512" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[11.25px]" data-node-id="15:513" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[26.25px] size-[3.75px] top-[11.25px]" data-node-id="15:514" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[15px]" data-node-id="15:515" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[3.75px] size-[3.75px] top-[15px]" data-node-id="15:516" data-name="Пиксель" />
                <div className="absolute bg-white left-[7.5px] size-[3.75px] top-[15px]" data-node-id="15:517" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[11.25px] size-[3.75px] top-[15px]" data-node-id="15:518" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[15px] size-[3.75px] top-[15px]" data-node-id="15:519" data-name="Пиксель" />
                <div className="absolute bg-white left-[18.75px] size-[3.75px] top-[15px]" data-node-id="15:520" data-name="Пиксель" />
                <div className="absolute bg-[#e6c3a3] left-[22.5px] size-[3.75px] top-[15px]" data-node-id="15:521" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[15px]" data-node-id="15:522" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[18.75px]" data-node-id="15:523" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[18.75px]" data-node-id="15:524" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[18.75px]" data-node-id="15:525" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[11.25px] size-[3.75px] top-[18.75px]" data-node-id="15:526" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[15px] size-[3.75px] top-[18.75px]" data-node-id="15:527" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[18.75px]" data-node-id="15:528" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[18.75px]" data-node-id="15:529" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[18.75px]" data-node-id="15:530" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[22.5px]" data-node-id="15:531" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[22.5px]" data-node-id="15:532" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[7.5px] size-[3.75px] top-[22.5px]" data-node-id="15:533" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[22.5px]" data-node-id="15:534" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[22.5px]" data-node-id="15:535" data-name="Пиксель" />
                <div className="absolute bg-[#b5825d] left-[18.75px] size-[3.75px] top-[22.5px]" data-node-id="15:536" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[22.5px]" data-node-id="15:537" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[22.5px]" data-node-id="15:538" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-0 size-[3.75px] top-[26.25px]" data-node-id="15:539" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[3.75px] size-[3.75px] top-[26.25px]" data-node-id="15:540" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[7.5px] size-[3.75px] top-[26.25px]" data-node-id="15:541" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[11.25px] size-[3.75px] top-[26.25px]" data-node-id="15:542" data-name="Пиксель" />
                <div className="absolute bg-[#674733] left-[15px] size-[3.75px] top-[26.25px]" data-node-id="15:543" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[18.75px] size-[3.75px] top-[26.25px]" data-node-id="15:544" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[22.5px] size-[3.75px] top-[26.25px]" data-node-id="15:545" data-name="Пиксель" />
                <div className="absolute bg-[#ca9672] left-[26.25px] size-[3.75px] top-[26.25px]" data-node-id="15:546" data-name="Пиксель" />
              </div>
              <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#252c24] text-[13px] whitespace-nowrap" data-node-id="15:547">
                Искатель
              </p>
              <div className="relative shrink-0 size-[16px]" data-node-id="15:548" data-name="Иконка · down">
                <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown} />
              </div>
            </div>
          </div>
          <div className="content-stretch flex flex-[1_0_0] flex-col gap-[16px] items-start min-h-px overflow-clip pl-[56px] pt-[28px] relative w-full" data-node-id="15:550" data-name="Приветствие и запуск">
            <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[11px] whitespace-nowrap" data-node-id="15:551">
              НОВОЕ ПРИКЛЮЧЕНИЕ ЖДЁТ
            </p>
            <div className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[0] relative shrink-0 text-[#faf4e3] text-[52px] whitespace-nowrap" data-node-id="15:552">
              <p className="leading-[1.4] mb-0">Твой мир начинается</p>
              <p className="leading-[1.4]">со звезды</p>
            </div>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#d4dccb] text-[15px] whitespace-nowrap" data-node-id="15:553">
              Знакомые блоки. Бесконечные возможности.
            </p>
            <div className="flex-[1_0_0] min-h-px relative w-[100px]" data-node-id="15:554" data-name="Воздух над запуском" />
            <div className="content-stretch flex flex-col gap-[12px] items-start overflow-clip relative shrink-0 w-[500px]" data-node-id="15:555" data-name="Запуск игры">
              <div className="bg-[#f3f0e7] border border-[#354036] border-solid content-stretch flex flex-col gap-[12px] h-[140px] items-start px-[24px] py-[20px] relative rounded-[4px] shrink-0 w-[500px]" data-node-id="15:556" data-name="Карточка / Активный профиль">
                <div className="content-stretch flex gap-[12px] items-center overflow-clip relative shrink-0 w-full" data-node-id="I15:556;15:67" data-name="Заголовок профиля">
                  <div className="relative shrink-0 size-[28px]" data-node-id="I15:556;15:68" data-name="Иконка · pack">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPack1} />
                  </div>
                  <div className="[word-break:break-word] content-stretch flex flex-[1_0_0] flex-col gap-[3px] items-start leading-[1.4] min-w-px not-italic overflow-clip relative" data-node-id="I15:556;15:70" data-name="Название и версия">
                    <p className="font-['Inter:Semi_Bold'] font-semibold relative shrink-0 text-[#273125] text-[18px] whitespace-nowrap" data-node-id="I15:556;15:71">
                      Моё приключение
                    </p>
                    <p className="font-['Inter:Regular'] font-normal relative shrink-0 text-[#626d5a] text-[12px] whitespace-pre" data-node-id="I15:556;15:72">{`Minecraft 1.21.1  ·  Fabric`}</p>
                  </div>
                  <div className="relative shrink-0 size-[20px]" data-node-id="I15:556;15:73" data-name="Иконка · down">
                    <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgDown1} />
                  </div>
                </div>
                <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="I15:556;15:75" data-name="Параметры">
                  <div className="bg-[#e4e2d6] content-stretch flex items-start overflow-clip px-[9px] py-[6px] relative rounded-[3px] shrink-0" data-node-id="I15:556;15:76" data-name="24 мода">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#626d5a] text-[11px] whitespace-nowrap" data-node-id="I15:556;15:77">
                      24 мода
                    </p>
                  </div>
                  <div className="bg-[#e4e2d6] content-stretch flex items-start overflow-clip px-[9px] py-[6px] relative rounded-[3px] shrink-0" data-node-id="I15:556;15:78" data-name="RAM 4 ГБ">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#626d5a] text-[11px] whitespace-nowrap" data-node-id="I15:556;15:79">
                      RAM 4 ГБ
                    </p>
                  </div>
                  <div className="bg-[#e4e2d6] content-stretch flex items-start overflow-clip px-[9px] py-[6px] relative rounded-[3px] shrink-0" data-node-id="I15:556;15:80" data-name="Готов к запуску">
                    <p className="[word-break:break-word] font-['Inter:Medium'] font-medium leading-[1.4] not-italic relative shrink-0 text-[#626d5a] text-[11px] whitespace-nowrap" data-node-id="I15:556;15:81">
                      Готов к запуску
                    </p>
                  </div>
                </div>
              </div>
              <div className="content-stretch flex gap-[8px] items-start overflow-clip relative shrink-0" data-node-id="15:572" data-name="Действия профиля">
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" propValue="Сменить профиль" />
                <Component className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" />
              </div>
              <div className="bg-[#e8bf65] content-stretch flex gap-[12px] items-center justify-center px-[24px] py-[19px] relative rounded-[4px] shrink-0 w-full" data-node-id="15:577" data-name="Кнопка / Запуск">
                <div className="relative shrink-0 size-[20px]" data-node-id="I15:577;15:46" data-name="Иконка · play">
                  <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgPlay} />
                </div>
                <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#111713] text-[16px] whitespace-nowrap" data-node-id="I15:577;15:48">
                  Открыть портал
                </p>
              </div>
            </div>
          </div>
          <div className="content-stretch flex gap-[8px] items-start overflow-clip p-[32px] relative shrink-0 w-full" data-node-id="15:581" data-name="Состояние игры">
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a7c894] text-[10px] whitespace-nowrap" data-node-id="15:582">
              ●
            </p>
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#e1e8d9] text-[11px] whitespace-nowrap" data-node-id="15:583">
              Всё готово к игре
            </p>
            <div className="flex-[1_0_0] h-px min-w-px relative" data-node-id="15:584" data-name="Свободное пространство" />
            <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#d6dfcc] text-[11px] whitespace-pre" data-node-id="15:585">{`Скин: Стив  ·  Изменить в аккаунтах`}</p>
          </div>
        </div>
      </div>
    </div>
  );
}
