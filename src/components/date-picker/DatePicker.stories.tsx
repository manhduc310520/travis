// Docs page and examples: date-picker. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { DatePicker } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/range-picker"
import Demo1Source from "./demo/range-picker.tsx?raw"
import Demo2 from "./demo/multiple"
import Demo2Source from "./demo/multiple.tsx?raw"
import Demo3 from "./demo/needConfirm"
import Demo3Source from "./demo/needConfirm.tsx?raw"
import Demo4 from "./demo/switchable"
import Demo4Source from "./demo/switchable.tsx?raw"
import Demo5 from "./demo/format"
import Demo5Source from "./demo/format.tsx?raw"
import Demo6 from "./demo/time"
import Demo6Source from "./demo/time.tsx?raw"
import Demo7 from "./demo/mask"
import Demo7Source from "./demo/mask.tsx?raw"
import Demo8 from "./demo/date-range"
import Demo8Source from "./demo/date-range.tsx?raw"
import Demo9 from "./demo/disabled"
import Demo9Source from "./demo/disabled.tsx?raw"
import Demo10 from "./demo/disabled-date"
import Demo10Source from "./demo/disabled-date.tsx?raw"
import Demo11 from "./demo/allow-empty"
import Demo11Source from "./demo/allow-empty.tsx?raw"
import Demo12 from "./demo/select-in-range"
import Demo12Source from "./demo/select-in-range.tsx?raw"
import Demo13 from "./demo/preset-ranges"
import Demo13Source from "./demo/preset-ranges.tsx?raw"
import Demo14 from "./demo/extra-footer"
import Demo14Source from "./demo/extra-footer.tsx?raw"
import Demo15 from "./demo/size"
import Demo15Source from "./demo/size.tsx?raw"
import Demo16 from "./demo/cell-render"
import Demo16Source from "./demo/cell-render.tsx?raw"
import Demo17 from "./demo/components"
import Demo17Source from "./demo/components.tsx?raw"
import Demo18 from "./demo/external-panel"
import Demo18Source from "./demo/external-panel.tsx?raw"
import Demo19 from "./demo/buddhist-era"
import Demo19Source from "./demo/buddhist-era.tsx?raw"
import Demo20 from "./demo/status"
import Demo20Source from "./demo/status.tsx?raw"
import Demo21 from "./demo/variant"
import Demo21Source from "./demo/variant.tsx?raw"
import Demo22 from "./demo/style-class"
import Demo22Source from "./demo/style-class.tsx?raw"
import Demo23 from "./demo/placement"
import Demo23Source from "./demo/placement.tsx?raw"
import Demo24 from "./demo/suffix"
import Demo24Source from "./demo/suffix.tsx?raw"
import Demo25 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"allowClear":{"description":"Tuỳ chỉnh nút xoá"},"className":{"description":"className của picker"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"cellRender":{"description":"Hàm render tuỳ chỉnh cho các ô của picker"},"components":{"description":"Các panel tuỳ chỉnh"},"defaultOpen":{"description":"Trạng thái mở ban đầu của picker"},"disabled":{"description":"Xác định DatePicker có bị vô hiệu hoá hay không"},"disabledDate":{"description":"Chỉ định ngày không thể chọn"},"format":{"description":"Đặt định dạng ngày; khi là một mảng thì hỗ trợ khớp nhiều định dạng, hiển thị theo định dạng đầu tiên. Tham khảo [dayjs#format](https://day.js.org/docs/en/display/format). Ví dụ: [Custom Format](#date-picker-demo-format)"},"order":{"description":"Tự động sắp xếp ngày khi chọn nhiều hoặc chọn khoảng"},"preserveInvalidOnBlur":{"description":"Không xoá nội dung ô nhập khi blur ngay cả khi giá trị đã nhập không hợp lệ"},"getPopupContainer":{"description":"Đặt container của lớp nổi, mặc định là tạo một phần tử `div` trong `body`"},"inputReadOnly":{"description":"Đặt thuộc tính `readonly` của thẻ input (tránh hiện bàn phím ảo trên thiết bị cảm ứng)"},"locale":{"description":"Cấu hình bản địa hoá"},"minDate":{"description":"Ngày nhỏ nhất, đồng thời giới hạn phạm vi chuyển panel"},"maxDate":{"description":"Ngày lớn nhất, đồng thời giới hạn phạm vi chuyển panel"},"mode":{"description":"Chế độ của panel picker"},"needConfirm":{"description":"Cần nhấn nút xác nhận để kích hoạt thay đổi giá trị. Mặc định là `false` khi `multiple`"},"nextIcon":{"description":"Icon next tuỳ chỉnh"},"open":{"description":"Trạng thái mở của picker"},"panelRender":{"description":"Tuỳ chỉnh việc render panel"},"picker":{"description":"Đặt loại picker"},"placeholder":{"description":"Placeholder của ô nhập ngày"},"placement":{"description":"Vị trí popup của ô chọn hiện ra"},"prefix":{"description":"Prefix tuỳ chỉnh"},"presets":{"description":"Các khoảng định sẵn để chọn nhanh. Giá trị định sẵn cũng có thể là hàm callback."},"prevIcon":{"description":"Icon prev tuỳ chỉnh"},"previewValue":{"description":"Khi người dùng hover vào một ngày trong tuỳ chọn, giá trị của ô nhập được thay đổi tạm thời"},"size":{"description":"Xác định kích thước ô nhập, chiều cao của `large` và `small` lần lượt là 40px và 24px, còn kích thước mặc định là 32px"},"status":{"description":"Đặt trạng thái validate"},"style":{"description":"Tuỳ chỉnh style của ô nhập"},"styles":{"description":"Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"suffixIcon":{"description":"Icon suffix tuỳ chỉnh"},"superNextIcon":{"description":"Icon super next tuỳ chỉnh"},"superPrevIcon":{"description":"Icon super prev tuỳ chỉnh"},"clearIcon":{"description":"(Chỉ hỗ trợ cấu hình chung) Icon xoá tuỳ chỉnh"},"variant":{"description":"Biến thể của picker"},"onClear":{"description":"Hàm callback khi nhấn nút xoá"},"onOpenChange":{"description":"Hàm callback, được thực thi khi lịch popup mở hoặc đóng"},"onPanelChange":{"description":"Hàm callback khi chế độ panel của picker thay đổi"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để chọn hoặc nhập một ngày." : "To select or input a date."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nKhi nhấn vào ô nhập, bạn có thể chọn một ngày từ lịch popup.\n\n## Ví dụ" : "## When To Use\n\nBy clicking the input box, you can select a date from a popup calendar.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="date-picker-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Trường hợp dùng cơ bản. Người dùng có thể chọn hoặc nhập một ngày trong panel." : "Basic use case. Users can select or input a date in a panel."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-range-picker" title="Range Picker" of={RangePicker} code={Demo1Source}>
        <DocMarkdown>{vi ? "Đặt kiểu range picker bằng prop `picker`." : "Set range picker type by `picker` prop."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-multiple" title="Multiple" of={Multiple} code={Demo2Source}>
        <DocMarkdown>{vi ? "Chọn nhiều ngày. Không hỗ trợ `showTime` và `picker=\"time\"`." : "Multiple selections. Does not support `showTime` and `picker=\"time\"`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-needconfirm" title="Need Confirm" of={NeedConfirm} code={Demo3Source}>
        <DocMarkdown>{vi ? "DatePicker tự động xác định có hiển thị nút xác nhận hay không dựa theo thuộc tính `picker`. Bạn cũng có thể đặt thuộc tính `needConfirm` để quyết định có hiển thị nút xác nhận hay không. Khi đặt `needConfirm`, người dùng phải nhấn nút xác nhận để hoàn tất việc chọn. Nếu không, lựa chọn sẽ được gửi đi khi picker mất focus hoặc khi chọn một ngày." : "DatePicker will automatically determine whether to show a confirm button according to the `picker` property. You can also set the `needConfirm` property to determine whether to show a confirm button. When `needConfirm` is set, the user must click the confirm button to complete the selection. Otherwise, the selection will be submitted when the picker loses focus or selects a date."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-switchable" title="Switchable picker" of={SwitchablePicker} code={Demo4Source}>
        <DocMarkdown>{vi ? "Chuyển đổi giữa các loại picker khác nhau bằng Select." : "Switch in different types of pickers by Select."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-format" title="Date Format" of={DateFormat} code={Demo5Source}>
        <DocMarkdown>{vi ? "Có thể đặt định dạng ngày bằng `format`. Khi `format` là một mảng, ô nhập có thể nhập theo bất kỳ định dạng hợp lệ nào trong mảng." : "We can set the date format by `format`. When `format` is an array, the input box can be entered in any of the valid formats of the array."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-time" title="Choose Time" of={ChooseTime} code={Demo6Source}>
        <DocMarkdown>{vi ? "Thuộc tính này cung cấp thêm phần chọn giờ. Khi `showTime` là một Object, các thuộc tính của nó sẽ được truyền cho `TimePicker` tích hợp sẵn." : "This property provides an additional time selection. When `showTime` is an Object, its properties will be passed on to the built-in `TimePicker`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-mask" title="Mask Format" of={MaskFormat} code={Demo7Source}>
        <DocMarkdown>{vi ? "Căn chỉnh định dạng ngày. Chuyển đổi lựa chọn bằng phím mũi tên. Khi blur sẽ cố gắng căn ngày về ngày hợp lệ gần nhất." : "Align the date format. Switch the selection by arrow keys. Will try to align the date to the last valid date when blur."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-date-range" title="Limit Date Range" of={LimitDateRange} code={Demo8Source}>
        <DocMarkdown>{vi ? "Giới hạn khoảng ngày khả dụng bằng `minDate` và `maxDate`." : "Limit the range of available dates by using `minDate` and `maxDate`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-disabled" title="Disabled" of={Disabled} code={Demo9Source}>
        <DocMarkdown>{vi ? "Trạng thái vô hiệu hoá của `DatePicker`. Bạn cũng có thể đặt là một mảng để vô hiệu hoá một trong các ô nhập." : "A disabled state of the `DatePicker`. You can also set as array to disable one of input."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-disabled-date" title="Disabled Date & Time" of={DisabledDateTime} code={Demo10Source}>
        <DocMarkdown>{vi ? "Vô hiệu hoá các ngày và giờ cụ thể bằng `disabledDate` và `disabledTime`, trong đó `disabledTime` chỉ hoạt động với `showTime`." : "Disable specific dates and times by using `disabledDate` and `disabledTime` respectively, and `disabledTime` only works with `showTime`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-allow-empty" title="Allow Empty" of={AllowEmpty} code={Demo11Source}>
        <DocMarkdown>{vi ? "Cho phép để trống ở RangePicker. Hữu ích khi bạn cần giữ lại \"ngày kết thúc\"." : "Allow empty for the RangePicker. It's useful when you need to keep the \"to date\"."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-select-in-range" title="Select range dates" of={SelectRangeDates} code={Demo12Source}>
        <DocMarkdown>{vi ? "Dùng `info.from` của `disabledDate` để giới hạn việc chọn khoảng ngày động." : "Using `info.from` of `disabledDate` to limit the dynamic date range selection."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-preset-ranges" title="Preset Ranges" of={PresetRanges} code={Demo13Source}>
        <DocMarkdown>{vi ? "Có thể đặt các khoảng định sẵn cho RangePicker để cải thiện trải nghiệm người dùng. Giá trị định sẵn cũng có thể là hàm callback." : "We can set preset ranges to RangePicker to improve user experience. Preset values can also be callback functions."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-extra-footer" title="Extra Footer" of={ExtraFooter} code={Demo14Source}>
        <DocMarkdown>{vi ? "Render phần footer bổ sung trong panel cho các yêu cầu tuỳ chỉnh." : "Render extra footer in panel for customized requirements."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-size" title="Three Sizes" of={ThreeSizes} code={Demo15Source}>
        <DocMarkdown>{vi ? "Ô nhập có ba kích thước: small, medium và large. Kích thước `medium` sẽ được dùng nếu bỏ qua `size`." : "The input box comes in three sizes: small, medium and large. The `medium` size will be used if `size` is omitted."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-cell-render" title="Customized Cell Rendering" of={CustomizedCellRendering} code={Demo16Source}>
        <DocMarkdown>{vi ? "Có thể tuỳ chỉnh việc render các ô trong lịch bằng cách truyền hàm `cellRender` cho `DatePicker`." : "We can customize the rendering of the cells in the calendar by providing a `cellRender` function to `DatePicker`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-components" title="Customize Panel" of={CustomizePanel} code={Demo17Source}>
        <DocMarkdown>{vi ? "Thay panel bằng `components`." : "Replace panel with `components`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-external-panel" title="External use panel" of={ExternalUsePanel} code={Demo18Source}>
        <DocMarkdown>{vi ? "Menu tuỳ chỉnh, panel chọn đặt bên ngoài." : "Custom menu, external selection panel."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-buddhist-era" title="Buddhist Era" of={BuddhistEra} code={Demo19Source}>
        <DocMarkdown>{vi ? "Dùng `locale` để hỗ trợ định dạng lịch đặc biệt." : "Use `locale` to support special calendar format."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-status" title="Status" of={Status} code={Demo20Source}>
        <DocMarkdown>{vi ? "Thêm trạng thái cho DatePicker bằng `status`, có thể là `error` hoặc `warning`." : "Add status to DatePicker with `status`, which could be `error` or `warning`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-variant" title="Variants" of={Variants} code={Demo21Source}>
        <DocMarkdown>{vi ? "Các biến thể của DatePicker, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." : "Variants of DatePicker, there are four variants: `outlined` `filled` `borderless` and `underlined`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo22Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của DatePicker bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of DatePicker by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="date-picker-demo-placement" title="Placement" of={Placement} code={Demo23Source}>
        <DocMarkdown>{vi ? "Bạn có thể chỉ định thủ công vị trí của popup qua `placement`." : "You can manually specify the position of the popup via `placement`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="date-picker-demo-suffix" title="Prefix and Suffix" of={PrefixAndSuffix} code={Demo24Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh `prefix` và `suffixIcon`." : "Custom `prefix` and `suffixIcon`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\nCó năm loại picker:\n\n- DatePicker\n- DatePicker\\[picker=\"month\"]\n- DatePicker\\[picker=\"week\"]\n- DatePicker\\[picker=\"year\"]\n- DatePicker\\[picker=\"quarter\"]\n- RangePicker\n\n### Bản địa hoá\n\nLocale mặc định là en-US. Nếu cần dùng ngôn ngữ khác, khuyến nghị dùng các component quốc tế hoá do chúng tôi cung cấp ở đầu vào ứng dụng. Xem: ConfigProvider.\n\nNếu có nhu cầu đặc biệt (chỉ đổi ngôn ngữ của một component), hãy dùng thuộc tính: locale. Ví dụ: default.\n\n" : "## API\n\nThere are five kinds of picker:\n\n- DatePicker\n- DatePicker\\[picker=\"month\"]\n- DatePicker\\[picker=\"week\"]\n- DatePicker\\[picker=\"year\"]\n- DatePicker\\[picker=\"quarter\"]\n- RangePicker\n\n### Localization\n\nThe default locale is en-US, if you need to use other languages, recommend to use internationalized components provided by us at the entrance. Look at: ConfigProvider.\n\nIf there are special needs (only modifying single component language), Please use the property: locale. Example: default.\n\n", "```jsx\n// The default locale is en-US, if you want to use other locale, just set locale in entry file globally.\n// Make sure you import the relevant dayjs file as well, otherwise the locale won't change for all texts (e.g. range picker months)\nimport locale from '@fabi/ui/locale/zh_CN';\nimport dayjs from 'dayjs';\n\nimport 'dayjs/locale/zh-cn';\n\ndayjs.locale('zh-cn');\n\n<ConfigProvider locale={locale}>\n  <DatePicker defaultValue={dayjs('2015-01-01', 'YYYY-MM-DD')} />\n</ConfigProvider>;\n```", vi ? "\n\n> **Cảnh báo**\n>\n> Khi dùng Next.js App Router, hãy nhớ thêm `'use client'` trước khi import các file locale của Day.js. Lý do là tất cả component của thư viện chỉ hoạt động ở phía client, nên việc import file locale trong RSC sẽ không có tác dụng.\n\n### API chung\n\nCác API sau được dùng chung cho DatePicker và RangePicker.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| allowClear | Tuỳ chỉnh nút xoá | boolean \\| { clearIcon?: ReactNode } | true | ✓ |\n| className | className của picker | string | - | ✓ |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| cellRender | Hàm render tuỳ chỉnh cho các ô của picker | (current: dayjs, info: { originNode: React.ReactElement,today: DateType, range?: 'start' \\| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| components | Các panel tuỳ chỉnh | Record&lt;Panel \\| 'input', React.ComponentType> | - | × |\n| defaultOpen | Trạng thái mở ban đầu của picker | boolean | - | × |\n| disabled | Xác định DatePicker có bị vô hiệu hoá hay không | boolean | false | × |\n| disabledDate | Chỉ định ngày không thể chọn | (currentDate: dayjs, info: { from?: dayjs, type: Picker }) => boolean | - | × |\n| format | Đặt định dạng ngày; khi là một mảng thì hỗ trợ khớp nhiều định dạng, hiển thị theo định dạng đầu tiên. Tham khảo [dayjs#format](https://day.js.org/docs/en/display/format). Ví dụ: [Custom Format](#date-picker-demo-format) | [formatType](#formattype) | @rc-component/picker | × |\n| order | Tự động sắp xếp ngày khi chọn nhiều hoặc chọn khoảng | boolean | true | × |\n| preserveInvalidOnBlur | Không xoá nội dung ô nhập khi blur ngay cả khi giá trị đã nhập không hợp lệ | boolean | false | × |\n| getPopupContainer | Đặt container của lớp nổi, mặc định là tạo một phần tử `div` trong `body` | function(trigger) | - | × |\n| inputReadOnly | Đặt thuộc tính `readonly` của thẻ input (tránh hiện bàn phím ảo trên thiết bị cảm ứng) | boolean | false | × |\n| locale | Cấu hình bản địa hoá | object | default | × |\n| minDate | Ngày nhỏ nhất, đồng thời giới hạn phạm vi chuyển panel | dayjs | - | × |\n| maxDate | Ngày lớn nhất, đồng thời giới hạn phạm vi chuyển panel | dayjs | - | × |\n| mode | Chế độ của panel picker | `time` \\| `date` \\| `month` \\| `year` \\| `decade` | - | × |\n| needConfirm | Cần nhấn nút xác nhận để kích hoạt thay đổi giá trị. Mặc định là `false` khi `multiple` | boolean | - | × |\n| nextIcon | Icon next tuỳ chỉnh | ReactNode | - | × |\n| open | Trạng thái mở của picker | boolean | - | × |\n| panelRender | Tuỳ chỉnh việc render panel | (panelNode) => ReactNode | - | × |\n| picker | Đặt loại picker | `date` \\| `week` \\| `month` \\| `quarter` \\| `year` | `date` | × |\n| placeholder | Placeholder của ô nhập ngày | string \\| \\[string,string] | - | × |\n| placement | Vị trí popup của ô chọn hiện ra | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | × |\n| prefix | Prefix tuỳ chỉnh | ReactNode | - | × |\n| presets | Các khoảng định sẵn để chọn nhanh. Giá trị định sẵn cũng có thể là hàm callback. | { label: React.ReactNode, value: Dayjs \\| (() => Dayjs) }\\[] | - | × |\n| prevIcon | Icon prev tuỳ chỉnh | ReactNode | - | × |\n| previewValue | Khi người dùng hover vào một ngày trong tuỳ chọn, giá trị của ô nhập được thay đổi tạm thời | false \\| hover | hover | × |\n| size | Xác định kích thước ô nhập, chiều cao của `large` và `small` lần lượt là 40px và 24px, còn kích thước mặc định là 32px | `large` \\| `medium` \\| `small` | - | × |\n| status | Đặt trạng thái validate | 'error' \\| 'warning' | - | × |\n| style | Tuỳ chỉnh style của ô nhập | CSSProperties | {} | ✓ |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffixIcon | Icon suffix tuỳ chỉnh | ReactNode | - | ✓ |\n| superNextIcon | Icon super next tuỳ chỉnh | ReactNode | - | × |\n| superPrevIcon | Icon super prev tuỳ chỉnh | ReactNode | - | × |\n| clearIcon | (Chỉ hỗ trợ cấu hình chung) Icon xoá tuỳ chỉnh | ReactNode | - | ✓ |\n| variant | Biến thể của picker | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onClear | Hàm callback khi nhấn nút xoá | () => void | - | × |\n| onOpenChange | Hàm callback, được thực thi khi lịch popup mở hoặc đóng | function(open) | - | × |\n| onPanelChange | Hàm callback khi chế độ panel của picker thay đổi | function(value, mode) | - | × |\n\n### Phương thức chung\n\n| Tên | Mô tả |\n| --- | --- |\n| blur() | Bỏ focus |\n| focus() | Nhận focus |\n\n### DatePicker\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| defaultPickerValue | Ngày mặc định của panel, sẽ được đặt lại khi panel mở | [dayjs](https://day.js.org/) | - |\n| defaultValue | Đặt ngày mặc định; nếu giờ bắt đầu hoặc giờ kết thúc là null hoặc undefined, khoảng ngày sẽ là khoảng mở | [dayjs](https://day.js.org/) | - |\n| disabledTime | Chỉ định các giờ không thể chọn | function(date) | - |\n| format | Đặt định dạng ngày. Tham khảo [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-MM-DD` |\n| multiple | Bật chọn nhiều. Không hỗ trợ `showTime` | boolean | false |\n| pickerValue | Ngày của panel. Dùng để điều khiển việc chuyển ngày của panel (controlled). Dùng cùng `onPanelChange` | [dayjs](https://day.js.org/) | - |\n| renderExtraFooter | Render footer bổ sung trong panel | (mode) => React.ReactNode | - |\n| showNow | Hiển thị lối tắt tới ngày giờ hiện tại | boolean | - |\n| showTime | Cung cấp thêm phần chọn giờ | object \\| boolean | TimePicker Options |\n| showTime.defaultOpenValue | Đặt giờ mặc định của ngày được chọn, [demo](#date-picker-demo-disabled-date) | [dayjs](https://day.js.org/) | dayjs() |\n| showWeek | Hiển thị thông tin tuần trong DatePicker | boolean | false |\n| value | Đặt ngày | [dayjs](https://day.js.org/) | - |\n| onChange | Hàm callback, có thể được thực thi khi giờ được chọn đang thay đổi | function(date: dayjs \\| null, dateString: string \\| null) | - |\n| onOk | Hàm callback khi nhấn nút ok | function() | - |\n| onPanelChange | Hàm callback khi panel thay đổi | function(value, mode) | - |\n\n### DatePicker\\[picker=year]\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| defaultValue | Đặt ngày mặc định | [dayjs](https://day.js.org/) | - |\n| format | Đặt định dạng ngày. Tham khảo [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY` |\n| multiple | Bật chọn nhiều | boolean | false |\n| renderExtraFooter | Render footer bổ sung trong panel | () => React.ReactNode | - |\n| tagRender | Tuỳ chỉnh việc render tag, chỉ áp dụng khi đặt `multiple` | (props) => ReactNode | - |\n| value | Đặt ngày | [dayjs](https://day.js.org/) | - |\n| onChange | Hàm callback, có thể được thực thi khi giờ được chọn đang thay đổi | function(date: dayjs \\| null, dateString: string \\| null) | - |\n\n### DatePicker\\[picker=quarter]\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| defaultValue | Đặt ngày mặc định | [dayjs](https://day.js.org/) | - |\n| format | Đặt định dạng ngày. Tham khảo [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-\\QQ` |\n| multiple | Bật chọn nhiều | boolean | false |\n| renderExtraFooter | Render footer bổ sung trong panel | () => React.ReactNode | - |\n| tagRender | Tuỳ chỉnh việc render tag, chỉ áp dụng khi đặt `multiple` | (props) => ReactNode | - |\n| value | Đặt ngày | [dayjs](https://day.js.org/) | - |\n| onChange | Hàm callback, có thể được thực thi khi giờ được chọn đang thay đổi | function(date: dayjs \\| null, dateString: string \\| null) | - |\n\n### DatePicker\\[picker=month]\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| defaultValue | Đặt ngày mặc định | [dayjs](https://day.js.org/) | - |\n| format | Đặt định dạng ngày. Tham khảo [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-MM` |\n| multiple | Bật chọn nhiều | boolean | false |\n| renderExtraFooter | Render footer bổ sung trong panel | () => React.ReactNode | - |\n| tagRender | Tuỳ chỉnh việc render tag, chỉ áp dụng khi đặt `multiple` | (props) => ReactNode | - |\n| value | Đặt ngày | [dayjs](https://day.js.org/) | - |\n| onChange | Hàm callback, có thể được thực thi khi giờ được chọn đang thay đổi | function(date: dayjs \\| null, dateString: string \\| null) | - |\n\n### DatePicker\\[picker=week]\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| defaultValue | Đặt ngày mặc định | [dayjs](https://day.js.org/) | - |\n| format | Đặt định dạng ngày. Tham khảo [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-wo` |\n| multiple | Bật chọn nhiều | boolean | false |\n| renderExtraFooter | Render footer bổ sung trong panel | (mode) => React.ReactNode | - |\n| tagRender | Tuỳ chỉnh việc render tag, chỉ áp dụng khi đặt `multiple` | (props) => ReactNode | - |\n| value | Đặt ngày | [dayjs](https://day.js.org/) | - |\n| onChange | Hàm callback, có thể được thực thi khi giờ được chọn đang thay đổi | function(date: dayjs \\| null, dateString: string \\| null) | - |\n| showWeek | Hiển thị thông tin tuần trong DatePicker | boolean | true |\n\n### RangePicker\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| allowEmpty | Cho phép để trống ô nhập bắt đầu hoặc kết thúc | \\[boolean, boolean] | \\[false, false] | × |\n| cellRender | Hàm render tuỳ chỉnh cho các ô của picker | (current: dayjs, info: { originNode: React.ReactElement,today: DateType, range?: 'start' \\| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| defaultPickerValue | Ngày mặc định của panel, sẽ được đặt lại khi panel mở | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| defaultValue | Đặt ngày mặc định | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| disabled | Có vô hiệu hoá ô bắt đầu hoặc kết thúc hay không | \\[boolean, boolean] | - | × |\n| disabledTime | Chỉ định các giờ không thể chọn | function(date: dayjs, partial: `start` \\| `end`, info: { from?: dayjs }) | - | × |\n| format | Đặt định dạng ngày. Tham khảo [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-MM-DD HH:mm:ss` | × |\n| id | Cấu hình id cho các ô nhập | { start?: string, end?: string } | - | × |\n| pickerValue | Ngày của panel. Dùng để điều khiển việc chuyển ngày của panel (controlled). Dùng cùng `onPanelChange` | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| presets | Các khoảng định sẵn để chọn nhanh. Giá trị định sẵn cũng có thể là hàm callback. | { label: React.ReactNode, value: \\[(Dayjs \\| (() => Dayjs)), (Dayjs \\| (() => Dayjs))] }\\[] | - | × |\n| renderExtraFooter | Render footer bổ sung trong panel | () => React.ReactNode | - | × |\n| separator | Đặt dấu phân cách giữa các ô nhập | React.ReactNode | `<SwapRightOutlined />` | ✓ |\n| showTime | Cung cấp thêm phần chọn giờ | object \\| boolean | TimePicker Options | × |\n| showTime.defaultOpenValue | Đặt giờ mặc định của ngày được chọn, [demo](#date-picker-demo-disabled-date) | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | \\[dayjs(), dayjs()] | × |\n| value | Đặt ngày | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| onCalendarChange | Hàm callback, có thể được thực thi khi giờ bắt đầu hoặc giờ kết thúc của khoảng đang thay đổi. | function(dates: \\[dayjs, dayjs], dateStrings: \\[string, string], info: { range:`start`\\|`end` }) | - | × |\n| onChange | Hàm callback, có thể được thực thi khi giờ được chọn đang thay đổi | function(dates: \\[dayjs, dayjs] \\| null, dateStrings: \\[string, string] \\| null) | - | × |\n| onFocus | Được gọi khi nhận focus | function(event, { range: 'start' \\| 'end' }) | - | × |\n| onBlur | Được gọi khi mất focus | function(event, { range: 'start' \\| 'end' }) | - | × |\n\n#### formatType\n\n" : "\n\n> **Warning**\n>\n> When using the Next.js App Router, make sure to add `'use client'` before importing Day.js locale files. This is because all components of the library only work on the client side, so importing locale files in RSC will not work.\n\n### Common API\n\nThe following APIs are shared by DatePicker, RangePicker.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| allowClear | Customize clear button | boolean \\| { clearIcon?: ReactNode } | true | ✓ |\n| className | The picker className | string | - | ✓ |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| cellRender | Custom rendering function for picker cells | (current: dayjs, info: { originNode: React.ReactElement,today: DateType, range?: 'start' \\| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| components | Custom panels | Record&lt;Panel \\| 'input', React.ComponentType> | - | × |\n| defaultOpen | Initial open state of picker | boolean | - | × |\n| disabled | Determine whether the DatePicker is disabled | boolean | false | × |\n| disabledDate | Specify the date that cannot be selected | (currentDate: dayjs, info: { from?: dayjs, type: Picker }) => boolean | - | × |\n| format | To set the date format, support multi-format matching when it is an array, display the first one shall prevail. refer to [dayjs#format](https://day.js.org/docs/en/display/format). for example: [Custom Format](#date-picker-demo-format) | [formatType](#formattype) | @rc-component/picker | × |\n| order | Auto order date when multiple or range selection | boolean | true | × |\n| preserveInvalidOnBlur | Don't clear the input on blur even when the typed value is invalid | boolean | false | × |\n| getPopupContainer | To set the container of the floating layer, while the default is to create a `div` element in `body` | function(trigger) | - | × |\n| inputReadOnly | Set the `readonly` attribute of the input tag (avoids virtual keyboard on touch devices) | boolean | false | × |\n| locale | Localization configuration | object | default | × |\n| minDate | The minimum date, which also limits the range of panel switching | dayjs | - | × |\n| maxDate | The maximum date, which also limits the range of panel switching | dayjs | - | × |\n| mode | The picker panel mode | `time` \\| `date` \\| `month` \\| `year` \\| `decade` | - | × |\n| needConfirm | Need click confirm button to trigger value change. Default `false` when `multiple` | boolean | - | × |\n| nextIcon | The custom next icon | ReactNode | - | × |\n| open | The open state of picker | boolean | - | × |\n| panelRender | Customize panel render | (panelNode) => ReactNode | - | × |\n| picker | Set picker type | `date` \\| `week` \\| `month` \\| `quarter` \\| `year` | `date` | × |\n| placeholder | The placeholder of date input | string \\| \\[string,string] | - | × |\n| placement | The position where the selection box pops up | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | × |\n| prefix | The custom prefix | ReactNode | - | × |\n| presets | The preset ranges for quick selection, Preset values can also be callback functions. | { label: React.ReactNode, value: Dayjs \\| (() => Dayjs) }\\[] | - | × |\n| prevIcon | The custom prev icon | ReactNode | - | × |\n| previewValue | When the user selects the date hover option, the value of the input field undergoes a temporary change | false \\| hover | hover | × |\n| size | To determine the size of the input box, the height of `large` and `small`, are 40px and 24px respectively, while default size is 32px | `large` \\| `medium` \\| `small` | - | × |\n| status | Set validation status | 'error' \\| 'warning' | - | × |\n| style | To customize the style of the input box | CSSProperties | {} | ✓ |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffixIcon | The custom suffix icon | ReactNode | - | ✓ |\n| superNextIcon | The custom super next icon | ReactNode | - | × |\n| superPrevIcon | The custom super prev icon | ReactNode | - | × |\n| clearIcon | (Only supports global configuration) Custom clear icon | ReactNode | - | ✓ |\n| variant | Variants of picker | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onClear | Callback when click the clear button | () => void | - | × |\n| onOpenChange | Callback function, can be executed whether the popup calendar is popped up or closed | function(open) | - | × |\n| onPanelChange | Callback when picker panel mode is changed | function(value, mode) | - | × |\n\n### Common Methods\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n### DatePicker\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| defaultPickerValue | Default panel date, will be reset when panel open | [dayjs](https://day.js.org/) | - |\n| defaultValue | To set default date, if start time or end time is null or undefined, the date range will be an open interval | [dayjs](https://day.js.org/) | - |\n| disabledTime | To specify the time that cannot be selected | function(date) | - |\n| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-MM-DD` |\n| multiple | Enable multiple selection. Not support `showTime` | boolean | false |\n| pickerValue | Panel date. Used for controlled switching of panel date. Work with `onPanelChange` | [dayjs](https://day.js.org/) | - |\n| renderExtraFooter | Render extra footer in panel | (mode) => React.ReactNode | - |\n| showNow | Show the fast access of current datetime | boolean | - |\n| showTime | To provide an additional time selection | object \\| boolean | TimePicker Options |\n| showTime.defaultOpenValue | To set default time of selected date, [demo](#date-picker-demo-disabled-date) | [dayjs](https://day.js.org/) | dayjs() |\n| showWeek | Show week info when in DatePicker | boolean | false |\n| value | To set date | [dayjs](https://day.js.org/) | - |\n| onChange | Callback function, can be executed when the selected time is changing | function(date: dayjs \\| null, dateString: string \\| null) | - |\n| onOk | Callback when click ok button | function() | - |\n| onPanelChange | Callback function for panel changing | function(value, mode) | - |\n\n### DatePicker\\[picker=year]\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| defaultValue | To set default date | [dayjs](https://day.js.org/) | - |\n| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY` |\n| multiple | Enable multiple selection | boolean | false |\n| renderExtraFooter | Render extra footer in panel | () => React.ReactNode | - |\n| tagRender | Customize tag render, only applies when `multiple` is set | (props) => ReactNode | - |\n| value | To set date | [dayjs](https://day.js.org/) | - |\n| onChange | Callback function, can be executed when the selected time is changing | function(date: dayjs \\| null, dateString: string \\| null) | - |\n\n### DatePicker\\[picker=quarter]\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| defaultValue | To set default date | [dayjs](https://day.js.org/) | - |\n| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-\\QQ` |\n| multiple | Enable multiple selection | boolean | false |\n| renderExtraFooter | Render extra footer in panel | () => React.ReactNode | - |\n| tagRender | Customize tag render, only applies when `multiple` is set | (props) => ReactNode | - |\n| value | To set date | [dayjs](https://day.js.org/) | - |\n| onChange | Callback function, can be executed when the selected time is changing | function(date: dayjs \\| null, dateString: string \\| null) | - |\n\n### DatePicker\\[picker=month]\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| defaultValue | To set default date | [dayjs](https://day.js.org/) | - |\n| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-MM` |\n| multiple | Enable multiple selection | boolean | false |\n| renderExtraFooter | Render extra footer in panel | () => React.ReactNode | - |\n| tagRender | Customize tag render, only applies when `multiple` is set | (props) => ReactNode | - |\n| value | To set date | [dayjs](https://day.js.org/) | - |\n| onChange | Callback function, can be executed when the selected time is changing | function(date: dayjs \\| null, dateString: string \\| null) | - |\n\n### DatePicker\\[picker=week]\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| defaultValue | To set default date | [dayjs](https://day.js.org/) | - |\n| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-wo` |\n| multiple | Enable multiple selection | boolean | false |\n| renderExtraFooter | Render extra footer in panel | (mode) => React.ReactNode | - |\n| tagRender | Customize tag render, only applies when `multiple` is set | (props) => ReactNode | - |\n| value | To set date | [dayjs](https://day.js.org/) | - |\n| onChange | Callback function, can be executed when the selected time is changing | function(date: dayjs \\| null, dateString: string \\| null) | - |\n| showWeek | Show week info when in DatePicker | boolean | true |\n\n### RangePicker\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| allowEmpty | Allow start or end input leave empty | \\[boolean, boolean] | \\[false, false] | × |\n| cellRender | Custom rendering function for picker cells | (current: dayjs, info: { originNode: React.ReactElement,today: DateType, range?: 'start' \\| 'end', type: PanelMode, locale?: Locale, subType?: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| defaultPickerValue | Default panel date, will be reset when panel open | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| defaultValue | To set default date | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| disabled | If disable start or end | \\[boolean, boolean] | - | × |\n| disabledTime | To specify the time that cannot be selected | function(date: dayjs, partial: `start` \\| `end`, info: { from?: dayjs }) | - | × |\n| format | To set the date format. refer to [dayjs#format](https://day.js.org/docs/en/display/format) | [formatType](#formattype) | `YYYY-MM-DD HH:mm:ss` | × |\n| id | Config input ids | { start?: string, end?: string } | - | × |\n| pickerValue | Panel date. Used for controlled switching of panel date. Work with `onPanelChange` | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| presets | The preset ranges for quick selection, Preset values can also be callback functions. | { label: React.ReactNode, value: \\[(Dayjs \\| (() => Dayjs)), (Dayjs \\| (() => Dayjs))] }\\[] | - | × |\n| renderExtraFooter | Render extra footer in panel | () => React.ReactNode | - | × |\n| separator | Set separator between inputs | React.ReactNode | `<SwapRightOutlined />` | ✓ |\n| showTime | To provide an additional time selection | object \\| boolean | TimePicker Options | × |\n| showTime.defaultOpenValue | To set default time of selected date, [demo](#date-picker-demo-disabled-date) | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | \\[dayjs(), dayjs()] | × |\n| value | To set date | \\[[dayjs](https://day.js.org/), [dayjs](https://day.js.org/)] | - | × |\n| onCalendarChange | Callback function, can be executed when the start time or the end time of the range is changing. | function(dates: \\[dayjs, dayjs], dateStrings: \\[string, string], info: { range:`start`\\|`end` }) | - | × |\n| onChange | Callback function, can be executed when the selected time is changing | function(dates: \\[dayjs, dayjs] \\| null, dateStrings: \\[string, string] \\| null) | - | × |\n| onFocus | Trigger when get focus | function(event, { range: 'start' \\| 'end' }) | - | × |\n| onBlur | Trigger when lose focus | function(event, { range: 'start' \\| 'end' }) | - | × |\n\n#### formatType\n\n", "```typescript\nimport type { Dayjs } from 'dayjs';\n\ntype Generic = string;\ntype GenericFn = (value: Dayjs) => string;\n\nexport type FormatType =\n  | Generic\n  | GenericFn\n  | Array<Generic | GenericFn>\n  | {\n      format: string;\n      type?: 'mask';\n    };\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo25 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="DatePicker" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Vì sao chọn năm xong thì date picker chuyển sang bảng ngày thay vì bảng tháng?\n\nSau khi chọn năm, hệ thống chuyển thẳng sang panel ngày thay vì panel tháng. Thiết kế này nhằm giảm gánh nặng thao tác cho người dùng, cho phép hoàn tất việc sửa năm chỉ với một lần nhấn, không cần vào lại giao diện chọn tháng. Đồng thời cũng tránh thêm gánh nặng nhận thức phải nhớ tháng.\n\n### Vì sao cấu hình dayjs.locale toàn cục không có tác dụng?\n\nHãy đặt prop `locale` của DatePicker hoặc của ConfigProvider.\n\n### Làm sao đổi ngày bắt đầu của tuần?\n\nVui lòng dùng ngôn ngữ đúng, hoặc cập nhật cấu hình `locale` của dayjs:\n\n" : "## FAQ\n\n### Why does the date picker switch to the date panel after selecting the year instead of the month panel?\n\nAfter selecting the year, the system directly switches to the date panel instead of month panel. This design is intended to reduce the user's operational burden by allowing them to complete the year modification with just one click, without having to enter the month selection interface again. At the same time, it also avoids additional cognitive burden of remembering the month.\n\n### Why config dayjs.locale globally not work?\n\nSet the `locale` prop of DatePicker or of ConfigProvider.\n\n### How to modify start day of week?\n\nPlease use correct language, or update dayjs `locale` config:\n\n", "```js\nimport dayjs from 'dayjs';\n\nimport 'dayjs/locale/zh-cn';\n\nimport updateLocale from 'dayjs/plugin/updateLocale';\n\ndayjs.extend(updateLocale);\ndayjs.updateLocale('zh-cn', {\n  weekStart: 0,\n});\n```", vi ? "\n\n### Vì sao panel gốc không chuyển khi dùng `panelRender`?\n\nKhi bạn thay đổi bố cục các node bằng `panelRender`, React sẽ unmount rồi mount lại, làm reset state của component. Bạn nên giữ bố cục ổn định." : "\n\n### Why origin panel don't switch when using `panelRender`?\n\nWhen you change the layout of nodes by `panelRender`, React will unmount and re-mount it which reset the component state. You should keep the layout stable."].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/DatePicker",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để chọn hoặc nhập một ngày." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"aria-label":"Date"},
  argTypes: {"allowClear":{"description":"Customize clear button","table":{"type":{"summary":"boolean | { clearIcon?: ReactNode }"},"defaultValue":{"summary":"true"}},"control":{"type":"object"}},"className":{"description":"The picker className","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"cellRender":{"description":"Custom rendering function for picker cells","table":{"type":{"summary":"(current: dayjs, info: { originNode: React.ReactElement,today: DateType, range?: 'start' | 'end', type: PanelMode, locale?: Locale, subType?: 'hour' | 'minute' | 'second' | 'meridiem' }) => React.ReactNode"}},"control":false},"components":{"description":"Custom panels","table":{"type":{"summary":"Record<Panel | 'input', React.ComponentType>"}},"control":{"type":"object"}},"defaultOpen":{"description":"Initial open state of picker","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"disabled":{"description":"Determine whether the DatePicker is disabled","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"disabledDate":{"description":"Specify the date that cannot be selected","table":{"type":{"summary":"(currentDate: dayjs, info: { from?: dayjs, type: Picker }) => boolean"}},"control":false},"format":{"description":"To set the date format, support multi-format matching when it is an array, display the first one shall prevail. refer to [dayjs#format](https://day.js.org/docs/en/display/format). for example: [Custom Format](#date-picker-demo-format)","table":{"type":{"summary":"formatType"},"defaultValue":{"summary":"@rc-component/picker"}},"control":false},"order":{"description":"Auto order date when multiple or range selection","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"preserveInvalidOnBlur":{"description":"Don't clear the input on blur even when the typed value is invalid","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"getPopupContainer":{"description":"To set the container of the floating layer, while the default is to create a `div` element in `body`","table":{"type":{"summary":"function(trigger)"}},"control":false},"inputReadOnly":{"description":"Set the `readonly` attribute of the input tag (avoids virtual keyboard on touch devices)","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"locale":{"description":"Localization configuration","table":{"type":{"summary":"object"},"defaultValue":{"summary":"default"}},"control":{"type":"object"}},"minDate":{"description":"The minimum date, which also limits the range of panel switching","table":{"type":{"summary":"dayjs"}},"control":false},"maxDate":{"description":"The maximum date, which also limits the range of panel switching","table":{"type":{"summary":"dayjs"}},"control":false},"mode":{"description":"The picker panel mode","table":{"type":{"summary":"time | date | month | year | decade"}},"control":{"type":"select"},"options":["time","date","month","year","decade"]},"needConfirm":{"description":"Need click confirm button to trigger value change. Default `false` when `multiple`","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"nextIcon":{"description":"The custom next icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"open":{"description":"The open state of picker","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"panelRender":{"description":"Customize panel render","table":{"type":{"summary":"(panelNode) => ReactNode"}},"control":false},"picker":{"description":"Set picker type","table":{"type":{"summary":"date | week | month | quarter | year"},"defaultValue":{"summary":"date"}},"control":{"type":"select"},"options":["date","week","month","quarter","year"]},"placeholder":{"description":"The placeholder of date input","table":{"type":{"summary":"string | [string,string]"}},"control":false},"placement":{"description":"The position where the selection box pops up","table":{"type":{"summary":"bottomLeft bottomRight topLeft topRight"},"defaultValue":{"summary":"bottomLeft"}},"control":{"type":"select"},"options":["bottomLeft","bottomRight","topLeft","topRight"]},"prefix":{"description":"The custom prefix","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"presets":{"description":"The preset ranges for quick selection, Preset values can also be callback functions.","table":{"type":{"summary":"{ label: React.ReactNode, value: Dayjs | (() => Dayjs) }[]"}},"control":false},"prevIcon":{"description":"The custom prev icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"previewValue":{"description":"When the user selects the date hover option, the value of the input field undergoes a temporary change","table":{"type":{"summary":"false | hover"},"defaultValue":{"summary":"hover"}},"control":false},"size":{"description":"To determine the size of the input box, the height of `large` and `small`, are 40px and 24px respectively, while default size is 32px","table":{"type":{"summary":"large | medium | small"}},"control":{"type":"select"},"options":["large","medium","small"]},"status":{"description":"Set validation status","table":{"type":{"summary":"'error' | 'warning'"}},"control":false},"style":{"description":"To customize the style of the input box","table":{"type":{"summary":"CSSProperties"},"defaultValue":{"summary":"{}"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"suffixIcon":{"description":"The custom suffix icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"superNextIcon":{"description":"The custom super next icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"superPrevIcon":{"description":"The custom super prev icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"clearIcon":{"description":"(Only supports global configuration) Custom clear icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"variant":{"description":"Variants of picker","table":{"type":{"summary":"outlined | borderless | filled | underlined"},"defaultValue":{"summary":"outlined"}},"control":{"type":"select"},"options":["outlined","borderless","filled","underlined"]},"onClear":{"description":"Callback when click the clear button","table":{"type":{"summary":"() => void"}},"action":"onClear"},"onOpenChange":{"description":"Callback function, can be executed whether the popup calendar is popped up or closed","table":{"type":{"summary":"function(open)"}},"action":"onOpenChange"},"onPanelChange":{"description":"Callback when picker panel mode is changed","table":{"type":{"summary":"function(value, mode)"}},"action":"onPanelChange"}},
  render: (args) => <DatePicker {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[DatePicker, 'DatePicker']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Trường hợp dùng cơ bản. Người dùng có thể chọn hoặc nhập một ngày trong panel." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Range Picker */
export const RangePicker: Story = {
  name: "Range Picker",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Đặt kiểu range picker bằng prop `picker`." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Multiple */
export const Multiple: Story = {
  name: "Multiple",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Chọn nhiều ngày. Không hỗ trợ `showTime` và `picker=\"time\"`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Need Confirm */
export const NeedConfirm: Story = {
  name: "Need Confirm",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "DatePicker tự động xác định có hiển thị nút xác nhận hay không dựa theo thuộc tính `picker`. Bạn cũng có thể đặt thuộc tính `needConfirm` để quyết định có hiển thị nút xác nhận hay không. Khi đặt `needConfirm`, người dùng phải nhấn nút xác nhận để hoàn tất việc chọn. Nếu không, lựa chọn sẽ được gửi đi khi picker mất focus hoặc khi chọn một ngày." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Switchable picker */
export const SwitchablePicker: Story = {
  name: "Switchable picker",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Chuyển đổi giữa các loại picker khác nhau bằng Select." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Date Format */
export const DateFormat: Story = {
  name: "Date Format",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Có thể đặt định dạng ngày bằng `format`. Khi `format` là một mảng, ô nhập có thể nhập theo bất kỳ định dạng hợp lệ nào trong mảng." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Choose Time */
export const ChooseTime: Story = {
  name: "Choose Time",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Thuộc tính này cung cấp thêm phần chọn giờ. Khi `showTime` là một Object, các thuộc tính của nó sẽ được truyền cho `TimePicker` tích hợp sẵn." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Mask Format */
export const MaskFormat: Story = {
  name: "Mask Format",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Căn chỉnh định dạng ngày. Chuyển đổi lựa chọn bằng phím mũi tên. Khi blur sẽ cố gắng căn ngày về ngày hợp lệ gần nhất." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Limit Date Range */
export const LimitDateRange: Story = {
  name: "Limit Date Range",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Giới hạn khoảng ngày khả dụng bằng `minDate` và `maxDate`." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Disabled */
export const Disabled: Story = {
  name: "Disabled",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Trạng thái vô hiệu hoá của `DatePicker`. Bạn cũng có thể đặt là một mảng để vô hiệu hoá một trong các ô nhập." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Disabled Date & Time */
export const DisabledDateTime: Story = {
  name: "Disabled Date & Time",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Vô hiệu hoá các ngày và giờ cụ thể bằng `disabledDate` và `disabledTime`, trong đó `disabledTime` chỉ hoạt động với `showTime`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Allow Empty */
export const AllowEmpty: Story = {
  name: "Allow Empty",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Cho phép để trống ở RangePicker. Hữu ích khi bạn cần giữ lại \"ngày kết thúc\"." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Select range dates */
export const SelectRangeDates: Story = {
  name: "Select range dates",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Dùng `info.from` của `disabledDate` để giới hạn việc chọn khoảng ngày động." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Preset Ranges */
export const PresetRanges: Story = {
  name: "Preset Ranges",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Có thể đặt các khoảng định sẵn cho RangePicker để cải thiện trải nghiệm người dùng. Giá trị định sẵn cũng có thể là hàm callback." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Extra Footer */
export const ExtraFooter: Story = {
  name: "Extra Footer",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Render phần footer bổ sung trong panel cho các yêu cầu tuỳ chỉnh." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}

/** Three Sizes */
export const ThreeSizes: Story = {
  name: "Three Sizes",
  render: () => <Demo15 />,
  parameters: {
    docs: {
      description: { story: "Ô nhập có ba kích thước: small, medium và large. Kích thước `medium` sẽ được dùng nếu bỏ qua `size`." },
      source: { code: Demo15Source, language: 'tsx' },
    },
  },
}

/** Customized Cell Rendering */
export const CustomizedCellRendering: Story = {
  name: "Customized Cell Rendering",
  render: () => <Demo16 />,
  parameters: {
    docs: {
      description: { story: "Có thể tuỳ chỉnh việc render các ô trong lịch bằng cách truyền hàm `cellRender` cho `DatePicker`." },
      source: { code: Demo16Source, language: 'tsx' },
    },
  },
}

/** Customize Panel */
export const CustomizePanel: Story = {
  name: "Customize Panel",
  render: () => <Demo17 />,
  parameters: {
    docs: {
      description: { story: "Thay panel bằng `components`." },
      source: { code: Demo17Source, language: 'tsx' },
    },
  },
}

/** External use panel */
export const ExternalUsePanel: Story = {
  name: "External use panel",
  render: () => <Demo18 />,
  parameters: {
    docs: {
      description: { story: "Menu tuỳ chỉnh, panel chọn đặt bên ngoài." },
      source: { code: Demo18Source, language: 'tsx' },
    },
  },
}

/** Buddhist Era */
export const BuddhistEra: Story = {
  name: "Buddhist Era",
  render: () => <Demo19 />,
  parameters: {
    docs: {
      description: { story: "Dùng `locale` để hỗ trợ định dạng lịch đặc biệt." },
      source: { code: Demo19Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo20 />,
  parameters: {
    docs: {
      description: { story: "Thêm trạng thái cho DatePicker bằng `status`, có thể là `error` hoặc `warning`." },
      source: { code: Demo20Source, language: 'tsx' },
    },
  },
}

/** Variants */
export const Variants: Story = {
  name: "Variants",
  render: () => <Demo21 />,
  parameters: {
    docs: {
      description: { story: "Các biến thể của DatePicker, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." },
      source: { code: Demo21Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo22 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của DatePicker bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo22Source, language: 'tsx' },
    },
  },
}

/** Placement */
export const Placement: Story = {
  name: "Placement",
  render: () => <Demo23 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể chỉ định thủ công vị trí của popup qua `placement`." },
      source: { code: Demo23Source, language: 'tsx' },
    },
  },
}

/** Prefix and Suffix */
export const PrefixAndSuffix: Story = {
  name: "Prefix and Suffix",
  render: () => <Demo24 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh `prefix` và `suffixIcon`." },
      source: { code: Demo24Source, language: 'tsx' },
    },
  },
}
