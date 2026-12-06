const imgPack = "https://www.figma.com/api/mcp/asset/8d4ae58e-e516-4718-bbe7-278e13f672a2.svg";
const imgDown = "https://www.figma.com/api/mcp/asset/3e9eedc4-2baa-4a5b-b5ac-aff963989df9.svg";
const imgAstra = "https://www.figma.com/api/mcp/asset/e54fa114-d6ee-4af6-8882-26f3d0b05bf2.svg";

function Component({ className }: { className?: string }) {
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

export default function Component11() {
  return (
    <div className="bg-[#0e1210] content-stretch flex flex-col gap-[24px] items-start px-[48px] py-[44px] relative size-full" data-node-id="15:23" data-name="11 · Визуальная система">
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#e8bf65] text-[12px] whitespace-nowrap" data-node-id="15:24">
        ASTRA / ВИЗУАЛЬНАЯ СИСТЕМА
      </p>
      <p className="[word-break:break-word] font-['Pixelify_Sans:SemiBold'] font-semibold leading-[1.4] relative shrink-0 text-[#f4f1e7] text-[38px] whitespace-nowrap" data-node-id="15:25">
        Создано для твоих миров
      </p>
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[14px] whitespace-nowrap" data-node-id="15:26">
        Блочная геометрия · радиус 4 px · сетка 8 px · интерфейс Inter · заголовки Pixelify Sans
      </p>
      <div className="content-stretch flex gap-[16px] items-start overflow-clip relative shrink-0" data-node-id="15:27" data-name="Палитра">
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0" data-node-id="15:28" data-name="Золото">
          <div className="bg-[#e8bf65] h-[66px] relative rounded-[3px] shrink-0 w-[238px]" data-node-id="15:29" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-pre" data-node-id="15:30">{`Золото  #E8BF65`}</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0" data-node-id="15:31" data-name="Уголь">
          <div className="bg-[#111713] h-[66px] relative rounded-[3px] shrink-0 w-[238px]" data-node-id="15:32" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-pre" data-node-id="15:33">{`Уголь  #111713`}</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0" data-node-id="15:34" data-name="Лес">
          <div className="bg-[#191f1b] h-[66px] relative rounded-[3px] shrink-0 w-[238px]" data-node-id="15:35" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-pre" data-node-id="15:36">{`Лес  #191F1B`}</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0" data-node-id="15:37" data-name="Граница">
          <div className="bg-[#354036] h-[66px] relative rounded-[3px] shrink-0 w-[238px]" data-node-id="15:38" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-pre" data-node-id="15:39">{`Граница  #354036`}</p>
        </div>
        <div className="content-stretch flex flex-col gap-[10px] items-start overflow-clip relative shrink-0" data-node-id="15:40" data-name="Молочный">
          <div className="bg-[#f3f0e7] h-[66px] relative rounded-[3px] shrink-0 w-[238px]" data-node-id="15:41" data-name="Rectangle" />
          <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-pre" data-node-id="15:42">{`Молочный  #F3F0E7`}</p>
        </div>
      </div>
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[20px] whitespace-nowrap" data-node-id="15:43">
        Кнопки / состояния
      </p>
      <div className="h-[54px] relative shrink-0 w-[892px]" data-node-id="15:44" data-name="Кнопки" />
      <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[12px] whitespace-pre" data-node-id="15:62">{`Обычная                         Наведение                        Нажатие                          Недоступна`}</p>
      <Component1 className="bg-[#242d25] border border-[#354036] border-solid content-stretch flex items-start px-[16px] py-[12px] relative rounded-[4px] shrink-0" />
      <p className="[word-break:break-word] font-['Inter:Semi_Bold'] font-semibold leading-[1.4] not-italic relative shrink-0 text-[#f4f1e7] text-[20px] whitespace-nowrap" data-node-id="15:65">
        Профиль / переиспользуемая карточка
      </p>
      <Component className="bg-[#191f1b] border border-[#354036] border-solid content-stretch flex flex-col gap-[12px] h-[140px] items-start px-[24px] py-[20px] relative rounded-[4px] shrink-0 w-[500px]" />
      <div className="content-stretch flex gap-[12px] items-start overflow-clip relative shrink-0" data-node-id="15:82" data-name="Подпись">
        <div className="relative shrink-0 size-[24px]" data-node-id="15:83" data-name="Звезда Astra">
          <img alt="" className="absolute block inset-0 max-w-none size-full" src={imgAstra} />
        </div>
        <p className="[word-break:break-word] font-['Inter:Regular'] font-normal leading-[1.4] not-italic relative shrink-0 text-[#a3aea1] text-[16px] whitespace-nowrap" data-node-id="15:84">
          Твой мир начинается со звезды
        </p>
      </div>
    </div>
  );
}
