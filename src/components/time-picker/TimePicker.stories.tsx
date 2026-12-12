// Docs page and examples: time-picker. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { TimePicker } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/value"
import Demo1Source from "./demo/value.tsx?raw"
import Demo2 from "./demo/size"
import Demo2Source from "./demo/size.tsx?raw"
import Demo3 from "./demo/need-confirm"
import Demo3Source from "./demo/need-confirm.tsx?raw"
import Demo4 from "./demo/disabled"
import Demo4Source from "./demo/disabled.tsx?raw"
import Demo5 from "./demo/hide-column"
import Demo5Source from "./demo/hide-column.tsx?raw"
import Demo6 from "./demo/interval-options"
import Demo6Source from "./demo/interval-options.tsx?raw"
import Demo7 from "./demo/addon"
import Demo7Source from "./demo/addon.tsx?raw"
import Demo8 from "./demo/12hours"
import Demo8Source from "./demo/12hours.tsx?raw"
import Demo9 from "./demo/change-on-scroll"
import Demo9Source from "./demo/change-on-scroll.tsx?raw"
import Demo10 from "./demo/range-picker"
import Demo10Source from "./demo/range-picker.tsx?raw"
import Demo11 from "./demo/variant"
import Demo11Source from "./demo/variant.tsx?raw"
import Demo12 from "./demo/status"
import Demo12Source from "./demo/status.tsx?raw"
import Demo13 from "./demo/suffix"
import Demo13Source from "./demo/suffix.tsx?raw"
import Demo14 from "./demo/style-class"
import Demo14Source from "./demo/style-class.tsx?raw"
import Demo15 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"allowClear":{"description":"Tuỳ chỉnh icon xoá"},"cellRender":{"description":"Hàm render tuỳ chỉnh cho các ô của picker"},"changeOnScroll":{"description":"Kích hoạt việc chọn khi cuộn cột"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"defaultValue":{"description":"Đặt giờ mặc định"},"disabled":{"description":"Xác định TimePicker có bị vô hiệu hoá hay không"},"disabledTime":{"description":"Chỉ định các giờ không thể chọn"},"format":{"description":"Đặt định dạng giờ"},"getPopupContainer":{"description":"Đặt container của lớp nổi, mặc định là tạo một phần tử div trong body"},"hideDisabledOptions":{"description":"Có ẩn các tuỳ chọn không thể chọn hay không"},"hourStep":{"description":"Khoảng cách giữa các giờ trong picker"},"inputReadOnly":{"description":"Đặt thuộc tính `readonly` của thẻ input (tránh hiện bàn phím ảo trên thiết bị cảm ứng)"},"minuteStep":{"description":"Khoảng cách giữa các phút trong picker"},"needConfirm":{"description":"Cần nhấn nút xác nhận để kích hoạt thay đổi giá trị"},"open":{"description":"Có hiển thị panel popup hay không"},"placeholder":{"description":"Hiển thị khi chưa có giá trị"},"placement":{"description":"Vị trí popup của ô chọn hiện ra"},"prefix":{"description":"Prefix tuỳ chỉnh"},"previewValue":{"description":"Khi người dùng hover vào một giờ trong tuỳ chọn, giá trị của ô nhập được thay đổi tạm thời"},"renderExtraFooter":{"description":"Được gọi từ panel time picker để render phần bổ sung ở cuối"},"secondStep":{"description":"Khoảng cách giữa các giây trong picker"},"showNow":{"description":"Có hiển thị nút `Now` trên panel hay không"},"size":{"description":"Xác định kích thước ô nhập, chiều cao của `large` và `small` lần lượt là 40px và 24px, còn kích thước mặc định là 32px"},"status":{"description":"Đặt trạng thái validate"},"styles":{"description":"Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"suffixIcon":{"description":"Icon suffix tuỳ chỉnh"},"use12Hours":{"description":"Hiển thị định dạng 12 giờ, với định dạng mặc định `h:mm:ss a`"},"value":{"description":"Đặt giờ"},"variant":{"description":"Biến thể của picker"},"onCalendarChange":{"description":"Hàm callback, có thể được thực thi khi giờ bắt đầu hoặc giờ kết thúc của khoảng đang thay đổi."},"onChange":{"description":"Hàm callback, có thể được thực thi khi giờ được chọn đang thay đổi"},"onClear":{"description":"Hàm callback khi nhấn nút xoá"},"onOpenChange":{"description":"Hàm callback được gọi khi panel mở/đóng"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để chọn/nhập một giờ." : "To select/input a time."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nKhi nhấn vào ô nhập, bạn có thể chọn một giờ từ panel popup.\n\n## Ví dụ" : "## When To Use\n\nBy clicking the input box, you can select a time from a popup panel.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="time-picker-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Nhấn vào `TimePicker`, sau đó có thể chọn hoặc nhập một giờ trong panel." : "Click `TimePicker`, and then we could select or input a time in panel."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="time-picker-demo-value" title="Under Control" of={UnderControl} code={Demo1Source}>
        <DocMarkdown>{vi ? "`value` và `onChange` cần được dùng cùng nhau," : "`value` and `onChange` should be used together,"}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="time-picker-demo-size" title="Three Sizes" of={ThreeSizes} code={Demo2Source}>
        <DocMarkdown>{vi ? "Ô nhập có ba kích thước: large, medium và small. Kích thước large dùng trong form, còn medium là mặc định." : "The input box comes in three sizes: large, medium and small. Large is used in the form, while the medium size is the default."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="time-picker-demo-need-confirm" title="Need Confirm" of={NeedConfirm} code={Demo3Source}>
        <DocMarkdown>{vi ? "TimePicker tự động xác định có hiển thị nút xác nhận hay không dựa theo thuộc tính `picker`. Bạn cũng có thể đặt thuộc tính `needConfirm` để quyết định có hiển thị nút xác nhận hay không. Khi đặt `needConfirm`, người dùng phải nhấn nút xác nhận để hoàn tất việc chọn. Nếu không, lựa chọn sẽ được gửi đi khi picker mất focus hoặc khi chọn một giờ." : "TimePicker will automatically determine whether to show a confirm button according to the `picker` property. You can also set the `needConfirm` property to determine whether to show a confirm button. When `needConfirm` is set, the user must click the confirm button to complete the selection. Otherwise, the selection will be submitted when the picker loses focus or select a time."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="time-picker-demo-disabled" title="disabled" of={Disabled} code={Demo4Source}>
        <DocMarkdown>{vi ? "Trạng thái vô hiệu hoá của `TimePicker`." : "A disabled state of the `TimePicker`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="time-picker-demo-hide-column" title="Hour and minute" of={HourAndMinute} code={Demo5Source}>
        <DocMarkdown>{vi ? "Khi bỏ bớt một phần của `format`, cột tương ứng trong panel cũng sẽ biến mất." : "While part of `format` is omitted, the corresponding column in panel will disappear, too."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="time-picker-demo-interval-options" title="interval option" of={IntervalOption} code={Demo6Source}>
        <DocMarkdown>{vi ? "Hiển thị các tuỳ chọn theo bước nhảy bằng `hourStep` `minuteStep` `secondStep`." : "Show stepped options by `hourStep` `minuteStep` `secondStep`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="time-picker-demo-addon" title="Addon" of={Addon} code={Demo7Source}>
        <DocMarkdown>{vi ? "Render nội dung bổ sung (addon) ở cuối panel của time picker." : "Render addon contents to time picker panel's bottom."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="time-picker-demo-12hours" title="12 hours" of={Example12Hours} code={Demo8Source}>
        <DocMarkdown>{vi ? "TimePicker định dạng 12 giờ, với định dạng mặc định `h:mm:ss a`." : "TimePicker of 12 hours format, with default format `h:mm:ss a`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="time-picker-demo-change-on-scroll" title="Change on scroll" of={ChangeOnScroll} code={Demo9Source}>
        <DocMarkdown>{vi ? "Dùng `changeOnScroll` và `needConfirm` để đổi giá trị khi cuộn." : "Use `changeOnScroll` and `needConfirm` to change the value when scrolling."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="time-picker-demo-range-picker" title="Time Range Picker" of={TimeRangePicker} code={Demo10Source}>
        <DocMarkdown>{vi ? "Dùng bộ chọn khoảng thời gian với `TimePicker.RangePicker`." : "Use time range picker with `TimePicker.RangePicker`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="time-picker-demo-variant" title="Variants" of={Variants} code={Demo11Source}>
        <DocMarkdown>{vi ? "Các biến thể của TimePicker, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." : "Variants of TimePicker, there are four variants: `outlined` `filled` `borderless` and `underlined`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="time-picker-demo-status" title="Status" of={Status} code={Demo12Source}>
        <DocMarkdown>{vi ? "Thêm trạng thái cho TimePicker bằng `status`, có thể là `error` hoặc `warning`." : "Add status to TimePicker with `status`, which could be `error` or `warning`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="time-picker-demo-suffix" title="Prefix and Suffix" of={PrefixAndSuffix} code={Demo13Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh `prefix` và `suffixIcon`." : "Custom `prefix` and `suffixIcon`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>dayjs</code></p>
      </DemoBox>
      <DemoBox id="time-picker-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo14Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của TimePicker bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of TimePicker by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{["## API\n\n---\n\n", "```jsx\nimport dayjs from 'dayjs';\nimport customParseFormat from 'dayjs/plugin/customParseFormat'\n\ndayjs.extend(customParseFormat)\n\n<TimePicker defaultValue={dayjs('13:30:56', 'HH:mm:ss')} />;\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| allowClear | Tuỳ chỉnh icon xoá | boolean \\| { clearIcon?: ReactNode } | true | ✓ |\n| cellRender | Hàm render tuỳ chỉnh cho các ô của picker | (current: number, info: { originNode: React.ReactElement, today: dayjs, range?: 'start' \\| 'end', subType: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| changeOnScroll | Kích hoạt việc chọn khi cuộn cột | boolean | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | Đặt giờ mặc định | [dayjs](https://day.js.org/) | - | × |\n| disabled | Xác định TimePicker có bị vô hiệu hoá hay không | boolean | false | × |\n| disabledTime | Chỉ định các giờ không thể chọn | [DisabledTime](#disabledtime) | - | × |\n| format | Đặt định dạng giờ | string | `HH:mm:ss` | × |\n| getPopupContainer | Đặt container của lớp nổi, mặc định là tạo một phần tử div trong body | function(trigger) | - | × |\n| hideDisabledOptions | Có ẩn các tuỳ chọn không thể chọn hay không | boolean | false | × |\n| hourStep | Khoảng cách giữa các giờ trong picker | number | 1 | × |\n| inputReadOnly | Đặt thuộc tính `readonly` của thẻ input (tránh hiện bàn phím ảo trên thiết bị cảm ứng) | boolean | false | × |\n| minuteStep | Khoảng cách giữa các phút trong picker | number | 1 | × |\n| needConfirm | Cần nhấn nút xác nhận để kích hoạt thay đổi giá trị | boolean | - | × |\n| open | Có hiển thị panel popup hay không | boolean | false | × |\n| placeholder | Hiển thị khi chưa có giá trị | string \\| \\[string, string] | `Select a time` | × |\n| placement | Vị trí popup của ô chọn hiện ra | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | × |\n| prefix | Prefix tuỳ chỉnh | ReactNode | - | × |\n| previewValue | Khi người dùng hover vào một giờ trong tuỳ chọn, giá trị của ô nhập được thay đổi tạm thời | false \\| hover | hover | × |\n| renderExtraFooter | Được gọi từ panel time picker để render phần bổ sung ở cuối | () => ReactNode | - | × |\n| secondStep | Khoảng cách giữa các giây trong picker | number | 1 | × |\n| showNow | Có hiển thị nút `Now` trên panel hay không | boolean | - | × |\n| size | Xác định kích thước ô nhập, chiều cao của `large` và `small` lần lượt là 40px và 24px, còn kích thước mặc định là 32px | `large` \\| `medium` \\| `small` | - | × |\n| status | Đặt trạng thái validate | 'error' \\| 'warning' \\| 'success' \\| 'validating' | - | × |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffixIcon | Icon suffix tuỳ chỉnh | ReactNode | - | ✓ |\n| use12Hours | Hiển thị định dạng 12 giờ, với định dạng mặc định `h:mm:ss a` | boolean | false | × |\n| value | Đặt giờ | [dayjs](https://day.js.org/) | - | × |\n| variant | Biến thể của picker | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onCalendarChange | Hàm callback, có thể được thực thi khi giờ bắt đầu hoặc giờ kết thúc của khoảng đang thay đổi. | function(dates: \\[dayjs, dayjs], dateStrings: \\[string, string], info: { range:`start`\\|`end` }) | - | × |\n| onChange | Hàm callback, có thể được thực thi khi giờ được chọn đang thay đổi | function(time: dayjs, timeString: string): void | - | × |\n| onClear | Hàm callback khi nhấn nút xoá | () => void | - | × |\n| onOpenChange | Hàm callback được gọi khi panel mở/đóng | (open: boolean) => void | - | × |\n\n#### DisabledTime\n\n" : "\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| allowClear | Customize clear icon | boolean \\| { clearIcon?: ReactNode } | true | ✓ |\n| cellRender | Custom rendering function for picker cells | (current: number, info: { originNode: React.ReactElement, today: dayjs, range?: 'start' \\| 'end', subType: 'hour' \\| 'minute' \\| 'second' \\| 'meridiem' }) => React.ReactNode | - | × |\n| changeOnScroll | Trigger selection when scroll the column | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultValue | To set default time | [dayjs](https://day.js.org/) | - | × |\n| disabled | Determine whether the TimePicker is disabled | boolean | false | × |\n| disabledTime | To specify the time that cannot be selected | [DisabledTime](#disabledtime) | - | × |\n| format | To set the time format | string | `HH:mm:ss` | × |\n| getPopupContainer | To set the container of the floating layer, while the default is to create a div element in body | function(trigger) | - | × |\n| hideDisabledOptions | Whether hide the options that can not be selected | boolean | false | × |\n| hourStep | Interval between hours in picker | number | 1 | × |\n| inputReadOnly | Set the `readonly` attribute of the input tag (avoids virtual keyboard on touch devices) | boolean | false | × |\n| minuteStep | Interval between minutes in picker | number | 1 | × |\n| needConfirm | Need click confirm button to trigger value change | boolean | - | × |\n| open | Whether to popup panel | boolean | false | × |\n| placeholder | Display when there's no value | string \\| \\[string, string] | `Select a time` | × |\n| placement | The position where the selection box pops up | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | × |\n| prefix | The custom prefix | ReactNode | - | × |\n| previewValue | When the user selects the time hover option, the value of the input field undergoes a temporary change | false \\| hover | hover | × |\n| renderExtraFooter | Called from time picker panel to render some addon to its bottom | () => ReactNode | - | × |\n| secondStep | Interval between seconds in picker | number | 1 | × |\n| showNow | Whether to show `Now` button on panel | boolean | - | × |\n| size | To determine the size of the input box, the height of `large` and `small`, are 40px and 24px respectively, while default size is 32px | `large` \\| `medium` \\| `small` | - | × |\n| status | Set validation status | 'error' \\| 'warning' \\| 'success' \\| 'validating' | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffixIcon | The custom suffix icon | ReactNode | - | ✓ |\n| use12Hours | Display as 12 hours format, with default format `h:mm:ss a` | boolean | false | × |\n| value | To set time | [dayjs](https://day.js.org/) | - | × |\n| variant | Variants of picker | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onCalendarChange | Callback function, can be executed when the start time or the end time of the range is changing. | function(dates: \\[dayjs, dayjs], dateStrings: \\[string, string], info: { range:`start`\\|`end` }) | - | × |\n| onChange | A callback function, can be executed when the selected time is changing | function(time: dayjs, timeString: string): void | - | × |\n| onClear | Callback when click the clear button | () => void | - | × |\n| onOpenChange | A callback function which will be called while panel opening/closing | (open: boolean) => void | - | × |\n\n#### DisabledTime\n\n", "```typescript\ntype DisabledTime = (now: Dayjs) => {\n  disabledHours?: () => number[];\n  disabledMinutes?: (selectedHour: number) => number[];\n  disabledSeconds?: (selectedHour: number, selectedMinute: number) => number[];\n  disabledMilliseconds?: (\n    selectedHour: number,\n    selectedMinute: number,\n    selectedSecond: number,\n  ) => number[];\n};\n```", vi ? "\n\n## Phương thức\n\n| Tên | Mô tả |\n| --- | --- |\n| blur() | Bỏ focus |\n| focus() | Nhận focus |\n\n### RangePicker\n\nCó các props giống RangePicker của DatePicker. Và bao gồm thêm các props:\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| disabledTime | Chỉ định các giờ không thể chọn | [RangeDisabledTime](#rangedisabledtime) | - |\n| order | Sắp xếp giờ bắt đầu và giờ kết thúc | boolean | true |\n\n### RangeDisabledTime\n\n" : "\n\n## Methods\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n### RangePicker\n\nSame props from RangePicker of DatePicker. And includes additional props:\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| disabledTime | To specify the time that cannot be selected | [RangeDisabledTime](#rangedisabledtime) | - |\n| order | Order start and end time | boolean | true |\n\n### RangeDisabledTime\n\n", "```typescript\ntype RangeDisabledTime = (\n  now: Dayjs,\n  type = 'start' | 'end',\n) => {\n  disabledHours?: () => number[];\n  disabledMinutes?: (selectedHour: number) => number[];\n  disabledSeconds?: (selectedHour: number, selectedMinute: number) => number[];\n};\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo15 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="DatePicker" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/TimePicker",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để chọn/nhập một giờ." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"aria-label":"Time"},
  argTypes: {"allowClear":{"description":"Customize clear icon","table":{"type":{"summary":"boolean | { clearIcon?: ReactNode }"},"defaultValue":{"summary":"true"}},"control":{"type":"object"}},"cellRender":{"description":"Custom rendering function for picker cells","table":{"type":{"summary":"(current: number, info: { originNode: React.ReactElement, today: dayjs, range?: 'start' | 'end', subType: 'hour' | 'minute' | 'second' | 'meridiem' }) => React.ReactNode"}},"control":false},"changeOnScroll":{"description":"Trigger selection when scroll the column","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"defaultValue":{"description":"To set default time","table":{"type":{"summary":"dayjs"}},"control":false},"disabled":{"description":"Determine whether the TimePicker is disabled","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"disabledTime":{"description":"To specify the time that cannot be selected","table":{"type":{"summary":"DisabledTime"}},"control":false},"format":{"description":"To set the time format","table":{"type":{"summary":"string"},"defaultValue":{"summary":"HH:mm:ss"}},"control":{"type":"text"}},"getPopupContainer":{"description":"To set the container of the floating layer, while the default is to create a div element in body","table":{"type":{"summary":"function(trigger)"}},"control":false},"hideDisabledOptions":{"description":"Whether hide the options that can not be selected","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"hourStep":{"description":"Interval between hours in picker","table":{"type":{"summary":"number"},"defaultValue":{"summary":"1"}},"control":{"type":"number"}},"inputReadOnly":{"description":"Set the `readonly` attribute of the input tag (avoids virtual keyboard on touch devices)","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"minuteStep":{"description":"Interval between minutes in picker","table":{"type":{"summary":"number"},"defaultValue":{"summary":"1"}},"control":{"type":"number"}},"needConfirm":{"description":"Need click confirm button to trigger value change","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"open":{"description":"Whether to popup panel","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"placeholder":{"description":"Display when there's no value","table":{"type":{"summary":"string | [string, string]"},"defaultValue":{"summary":"Select a time"}},"control":false},"placement":{"description":"The position where the selection box pops up","table":{"type":{"summary":"bottomLeft bottomRight topLeft topRight"},"defaultValue":{"summary":"bottomLeft"}},"control":{"type":"select"},"options":["bottomLeft","bottomRight","topLeft","topRight"]},"prefix":{"description":"The custom prefix","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"previewValue":{"description":"When the user selects the time hover option, the value of the input field undergoes a temporary change","table":{"type":{"summary":"false | hover"},"defaultValue":{"summary":"hover"}},"control":false},"renderExtraFooter":{"description":"Called from time picker panel to render some addon to its bottom","table":{"type":{"summary":"() => ReactNode"}},"control":false},"secondStep":{"description":"Interval between seconds in picker","table":{"type":{"summary":"number"},"defaultValue":{"summary":"1"}},"control":{"type":"number"}},"showNow":{"description":"Whether to show `Now` button on panel","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"size":{"description":"To determine the size of the input box, the height of `large` and `small`, are 40px and 24px respectively, while default size is 32px","table":{"type":{"summary":"large | medium | small"}},"control":{"type":"select"},"options":["large","medium","small"]},"status":{"description":"Set validation status","table":{"type":{"summary":"'error' | 'warning' | 'success' | 'validating'"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"suffixIcon":{"description":"The custom suffix icon","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"use12Hours":{"description":"Display as 12 hours format, with default format `h:mm:ss a`","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"value":{"description":"To set time","table":{"type":{"summary":"dayjs"}},"control":false},"variant":{"description":"Variants of picker","table":{"type":{"summary":"outlined | borderless | filled | underlined"},"defaultValue":{"summary":"outlined"}},"control":{"type":"select"},"options":["outlined","borderless","filled","underlined"]},"onCalendarChange":{"description":"Callback function, can be executed when the start time or the end time of the range is changing.","table":{"type":{"summary":"function(dates: [dayjs, dayjs], dateStrings: [string, string], info: { range:start|end })"}},"action":"onCalendarChange"},"onChange":{"description":"A callback function, can be executed when the selected time is changing","table":{"type":{"summary":"function(time: dayjs, timeString: string): void"}},"action":"onChange"},"onClear":{"description":"Callback when click the clear button","table":{"type":{"summary":"() => void"}},"action":"onClear"},"onOpenChange":{"description":"A callback function which will be called while panel opening/closing","table":{"type":{"summary":"(open: boolean) => void"}},"action":"onOpenChange"}},
  render: (args) => <TimePicker {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[TimePicker, 'TimePicker']]).get(el.type) ?? 'Component'),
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
      description: { story: "Nhấn vào `TimePicker`, sau đó có thể chọn hoặc nhập một giờ trong panel." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Under Control */
export const UnderControl: Story = {
  name: "Under Control",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "`value` và `onChange` cần được dùng cùng nhau," },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Three Sizes */
export const ThreeSizes: Story = {
  name: "Three Sizes",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Ô nhập có ba kích thước: large, medium và small. Kích thước large dùng trong form, còn medium là mặc định." },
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
      description: { story: "TimePicker tự động xác định có hiển thị nút xác nhận hay không dựa theo thuộc tính `picker`. Bạn cũng có thể đặt thuộc tính `needConfirm` để quyết định có hiển thị nút xác nhận hay không. Khi đặt `needConfirm`, người dùng phải nhấn nút xác nhận để hoàn tất việc chọn. Nếu không, lựa chọn sẽ được gửi đi khi picker mất focus hoặc khi chọn một giờ." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** disabled */
export const Disabled: Story = {
  name: "disabled",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Trạng thái vô hiệu hoá của `TimePicker`." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Hour and minute */
export const HourAndMinute: Story = {
  name: "Hour and minute",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Khi bỏ bớt một phần của `format`, cột tương ứng trong panel cũng sẽ biến mất." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** interval option */
export const IntervalOption: Story = {
  name: "interval option",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị các tuỳ chọn theo bước nhảy bằng `hourStep` `minuteStep` `secondStep`." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Addon */
export const Addon: Story = {
  name: "Addon",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Render nội dung bổ sung (addon) ở cuối panel của time picker." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** 12 hours */
export const Example12Hours: Story = {
  name: "12 hours",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "TimePicker định dạng 12 giờ, với định dạng mặc định `h:mm:ss a`." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Change on scroll */
export const ChangeOnScroll: Story = {
  name: "Change on scroll",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Dùng `changeOnScroll` và `needConfirm` để đổi giá trị khi cuộn." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Time Range Picker */
export const TimeRangePicker: Story = {
  name: "Time Range Picker",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Dùng bộ chọn khoảng thời gian với `TimePicker.RangePicker`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Variants */
export const Variants: Story = {
  name: "Variants",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Các biến thể của TimePicker, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Thêm trạng thái cho TimePicker bằng `status`, có thể là `error` hoặc `warning`." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Prefix and Suffix */
export const PrefixAndSuffix: Story = {
  name: "Prefix and Suffix",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh `prefix` và `suffixIcon`." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của TimePicker bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}
