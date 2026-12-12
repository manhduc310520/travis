// Docs page and examples: input-number. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { InputNumber } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/size"
import Demo1Source from "./demo/size.tsx?raw"
import Demo2 from "./demo/disabled"
import Demo2Source from "./demo/disabled.tsx?raw"
import Demo3 from "./demo/digit"
import Demo3Source from "./demo/digit.tsx?raw"
import Demo4 from "./demo/formatter"
import Demo4Source from "./demo/formatter.tsx?raw"
import Demo5 from "./demo/keyboard"
import Demo5Source from "./demo/keyboard.tsx?raw"
import Demo6 from "./demo/change-on-wheel"
import Demo6Source from "./demo/change-on-wheel.tsx?raw"
import Demo7 from "./demo/variant"
import Demo7Source from "./demo/variant.tsx?raw"
import Demo8 from "./demo/spinner"
import Demo8Source from "./demo/spinner.tsx?raw"
import Demo9 from "./demo/out-of-range"
import Demo9Source from "./demo/out-of-range.tsx?raw"
import Demo10 from "./demo/presuffix"
import Demo10Source from "./demo/presuffix.tsx?raw"
import Demo11 from "./demo/status"
import Demo11Source from "./demo/status.tsx?raw"
import Demo12 from "./demo/focus"
import Demo12Source from "./demo/focus.tsx?raw"
import Demo13 from "./demo/style-class"
import Demo13Source from "./demo/style-class.tsx?raw"
import Demo14 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"changeOnBlur":{"description":"Kích hoạt `onChange` khi blur. Ví dụ: đặt lại giá trị về trong khoảng khi blur"},"changeOnWheel":{"description":"Cho phép điều khiển bằng con lăn chuột"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"controls":{"description":"Có hiển thị nút điều khiển `+-` hay không, hoặc đặt icon mũi tên tuỳ chỉnh"},"decimalSeparator":{"description":"Dấu phân cách thập phân"},"placeholder":{"description":"Chữ gợi ý khi ô trống"},"defaultValue":{"description":"Giá trị ban đầu"},"disabled":{"description":"Ô nhập có bị vô hiệu hoá hay không"},"formatter":{"description":"Chỉ định định dạng của giá trị hiển thị"},"keyboard":{"description":"Có bật hành vi bàn phím hay không"},"max":{"description":"Giá trị lớn nhất"},"min":{"description":"Giá trị nhỏ nhất"},"parser":{"description":"Chỉ định giá trị được trích xuất từ formatter"},"precision":{"description":"Độ chính xác của giá trị nhập. Sẽ dùng `formatter` khi có cấu hình `formatter`"},"readOnly":{"description":"Ô nhập có ở chế độ chỉ đọc hay không"},"status":{"description":"Đặt trạng thái xác thực"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm."},"prefix":{"description":"Icon tiền tố của Input"},"suffix":{"description":"Icon hậu tố của Input"},"size":{"description":"Chiều cao của ô nhập"},"step":{"description":"Số mà giá trị hiện tại được tăng hoặc giảm mỗi lần. Có thể là số nguyên hoặc số thập phân"},"stringMode":{"description":"Đặt giá trị dạng chuỗi để hỗ trợ số thập phân độ chính xác cao. `onChange` sẽ trả về giá trị dạng chuỗi"},"mode":{"description":"Hiển thị ô nhập hoặc spinner"},"value":{"description":"Giá trị hiện tại của component"},"variant":{"description":"Các variant của Input"},"onChange":{"description":"Hàm callback được kích hoạt khi giá trị thay đổi"},"onPressEnter":{"description":"Hàm callback được kích hoạt khi nhấn phím Enter"},"onStep":{"description":"Hàm callback được kích hoạt khi nhấp nút tăng/giảm, dùng bàn phím hoặc con lăn chuột"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Nhập một số trong khoảng cho phép bằng chuột hoặc bàn phím." : "Enter a number within certain range with the mouse or keyboard."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nKhi cần nhập một giá trị số.\n\n## Ví dụ" : "## When To Use\n\nWhen a numeric value needs to be provided.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="input-number-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Ô nhập chỉ nhận số." : "Numeric-only input box."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-size" title="Sizes" of={Sizes} code={Demo1Source}>
        <DocMarkdown>{vi ? "Ô nhập số có ba kích thước. Mặc định là `32px`. Hai kích thước còn lại là `large` và `small`, tương ứng `40px` và `24px`." : "There are three sizes available to a numeric input box. By default, the size is `32px`. The two additional sizes are `large` and `small` which means `40px` and `24px`, respectively."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-disabled" title="Disabled" of={Disabled} code={Demo2Source}>
        <DocMarkdown>{vi ? "Nhấp nút để chuyển đổi giữa trạng thái khả dụng và vô hiệu hoá." : "Click the button to toggle between available and disabled states."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-digit" title="High precision decimals" of={HighPrecisionDecimals} code={Demo3Source}>
        <DocMarkdown>{vi ? "Dùng `stringMode` để hỗ trợ số thập phân độ chính xác cao. Khi đó `onChange` sẽ trả về giá trị dạng chuỗi. Bạn cần polyfill BigInt nếu trình duyệt không hỗ trợ." : "Use `stringMode` to support high precision decimals support. `onChange` will return string value instead. You need polyfill of BigInt if browser not support."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-formatter" title="Formatter" of={Formatter} code={Demo4Source}>
        <DocMarkdown>{vi ? "Hiển thị giá trị theo ngữ cảnh của nó bằng `formatter`, và thường dùng `parser` cùng lúc." : "Display value within it's situation with `formatter`, and we usually use `parser` at the same time."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-keyboard" title="Keyboard" of={Keyboard} code={Demo5Source}>
        <DocMarkdown>{vi ? "Điều khiển hành vi bàn phím bằng `keyboard`." : "Control keyboard behavior by `keyboard`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-change-on-wheel" title="Wheel" of={Wheel} code={Demo6Source}>
        <DocMarkdown>{vi ? "Điều khiển bằng con lăn chuột." : "Control with mouse wheel."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-variant" title="Variants" of={Variants} code={Demo7Source}>
        <DocMarkdown>{vi ? "Các variant của InputNumber, có bốn variant: `outlined` `filled` `borderless` và `underlined`." : "Variants of InputNumber, there are four variants: `outlined` `filled` `borderless` and `underlined`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-spinner" title="Spinner" of={Spinner} code={Demo8Source}>
        <DocMarkdown>{vi ? "Nút tăng giảm số." : "Digit spinner."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-out-of-range" title="Out of range" of={OutOfRange} code={Demo9Source}>
        <DocMarkdown>{vi ? "Hiển thị style cảnh báo khi `value` vượt ngoài khoảng cho phép do điều khiển." : "Show warning style when `value` is out of range by control."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-presuffix" title="Prefix / Suffix" of={PrefixSuffix} code={Demo10Source}>
        <DocMarkdown>{vi ? "Thêm tiền tố hoặc hậu tố bên trong ô nhập." : "Add a prefix or suffix inside input."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-status" title="Status" of={Status} code={Demo11Source}>
        <DocMarkdown>{vi ? "Thêm trạng thái cho InputNumber bằng `status`, có thể là `error` hoặc `warning`." : "Add status to InputNumber with `status`, which could be `error` or `warning`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-focus" title="Focus" of={Focus} code={Demo12Source}>
        <DocMarkdown>{vi ? "Focus với tuỳ chọn bổ sung." : "Focus with additional option."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-number-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo13Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của InputNumber bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of the InputNumber by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| changeOnBlur | Kích hoạt `onChange` khi blur. Ví dụ: đặt lại giá trị về trong khoảng khi blur | boolean | true | × |\n| changeOnWheel | Cho phép điều khiển bằng con lăn chuột | boolean | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| controls | Có hiển thị nút điều khiển `+-` hay không, hoặc đặt icon mũi tên tuỳ chỉnh | boolean \\| { upIcon?: React.ReactNode; downIcon?: React.ReactNode; } | - | × |\n| decimalSeparator | Dấu phân cách thập phân | string | - | × |\n| placeholder | Chữ gợi ý khi ô trống | string | - | × |\n| defaultValue | Giá trị ban đầu | number | - | × |\n| disabled | Ô nhập có bị vô hiệu hoá hay không | boolean | false | × |\n| formatter | Chỉ định định dạng của giá trị hiển thị | function(value: number \\| string, info: { userTyping: boolean, input: string }): string | - | × |\n| keyboard | Có bật hành vi bàn phím hay không | boolean | true | × |\n| max | Giá trị lớn nhất | number | [Number.MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER) | × |\n| min | Giá trị nhỏ nhất | number | [Number.MIN_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER) | × |\n| parser | Chỉ định giá trị được trích xuất từ formatter | function(string): number | - | × |\n| precision | Độ chính xác của giá trị nhập. Sẽ dùng `formatter` khi có cấu hình `formatter` | number | - | × |\n| readOnly | Ô nhập có ở chế độ chỉ đọc hay không | boolean | false | × |\n| status | Đặt trạng thái xác thực | 'error' \\| 'warning' | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| prefix | Icon tiền tố của Input | ReactNode | - | × |\n| suffix | Icon hậu tố của Input | ReactNode | - | × |\n| size | Chiều cao của ô nhập | `large` \\| `medium` \\| `small` | - | × |\n| step | Số mà giá trị hiện tại được tăng hoặc giảm mỗi lần. Có thể là số nguyên hoặc số thập phân | number \\| string | 1 | × |\n| stringMode | Đặt giá trị dạng chuỗi để hỗ trợ số thập phân độ chính xác cao. `onChange` sẽ trả về giá trị dạng chuỗi | boolean | false | × |\n| mode | Hiển thị ô nhập hoặc spinner | `'input' \\| 'spinner'` | `'input'` | × |\n| value | Giá trị hiện tại của component | number | - | × |\n| variant | Các variant của Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onChange | Hàm callback được kích hoạt khi giá trị thay đổi | function(value: number \\| string \\| null) | - | × |\n| onPressEnter | Hàm callback được kích hoạt khi nhấn phím Enter | function(e) | - | × |\n| onStep | Hàm callback được kích hoạt khi nhấp nút tăng/giảm, dùng bàn phím hoặc con lăn chuột | (value: number, info: { offset: number, type: 'up' \\| 'down', emitter: 'handler' \\| 'keydown' \\| 'wheel' }) => void | - | × |\n\n## Ref\n\n| Tên | Mô tả | Kiểu |\n| --- | --- | --- |\n| blur() | Bỏ focus | - |\n| focus() | Đặt focus | (option?: { preventScroll?: boolean, cursor?: 'start' \\| 'end' \\| 'all' }) |\n| nativeElement | Phần tử DOM gốc | - |\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| changeOnBlur | Trigger `onChange` when blur. e.g. reset value in range by blur | boolean | true | × |\n| changeOnWheel | Allows control with mouse wheel | boolean | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| controls | Whether to show `+-` controls, or set custom arrow icons | boolean \\| { upIcon?: React.ReactNode; downIcon?: React.ReactNode; } | - | × |\n| decimalSeparator | Decimal separator | string | - | × |\n| placeholder | Placeholder | string | - | × |\n| defaultValue | The initial value | number | - | × |\n| disabled | If the input is disabled | boolean | false | × |\n| formatter | Specifies the format of the value presented | function(value: number \\| string, info: { userTyping: boolean, input: string }): string | - | × |\n| keyboard | If keyboard behavior is enabled | boolean | true | × |\n| max | The max value | number | [Number.MAX_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MAX_SAFE_INTEGER) | × |\n| min | The min value | number | [Number.MIN_SAFE_INTEGER](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/MIN_SAFE_INTEGER) | × |\n| parser | Specifies the value extracted from formatter | function(string): number | - | × |\n| precision | The precision of input value. Will use `formatter` when config of `formatter` | number | - | × |\n| readOnly | If the input is readonly | boolean | false | × |\n| status | Set validation status | 'error' \\| 'warning' | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| prefix | The prefix icon for the Input | ReactNode | - | × |\n| suffix | The suffix icon for the Input | ReactNode | - | × |\n| size | The height of input box | `large` \\| `medium` \\| `small` | - | × |\n| step | The number to which the current value is increased or decreased. It can be an integer or decimal | number \\| string | 1 | × |\n| stringMode | Set value as string to support high precision decimals. Will return string value by `onChange` | boolean | false | × |\n| mode | Show input or spinner | `'input' \\| 'spinner'` | `'input'` | × |\n| value | The current value of the component | number | - | × |\n| variant | Variants of Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onChange | The callback triggered when the value is changed | function(value: number \\| string \\| null) | - | × |\n| onPressEnter | The callback function that is triggered when Enter key is pressed | function(e) | - | × |\n| onStep | The callback function that is triggered when click up or down buttons / Keyboard / Wheel | (value: number, info: { offset: number, type: 'up' \\| 'down', emitter: 'handler' \\| 'keydown' \\| 'wheel' }) => void | - | × |\n\n## Ref\n\n| Name | Description | Type |\n| --- | --- | --- |\n| blur() | Remove focus | - |\n| focus() | Get focus | (option?: { preventScroll?: boolean, cursor?: 'start' \\| 'end' \\| 'all' }) |\n| nativeElement | The native DOM element | - |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo14 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="InputNumber" /></div></DocUnstyled>
      <DocMarkdown>{vi ? "## Lưu ý\n\nTheo [tài liệu về input](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/number#Using_number_inputs), có vẻ cộng đồng này không hỗ trợ việc đưa sẵn `type=\"number\"` vào các thuộc tính của `<Input />`, nên bạn cứ thoải mái thêm vào khi cần, và lưu ý rằng rất nên dùng xác thực phía server, vì xác thực phía client có thể bị người dùng nâng cao chỉnh sửa.\n\n## Câu hỏi thường gặp\n\n### Tại sao `value` có thể vượt quá `min` hoặc `max` ở chế độ controlled?\n\nLập trình viên tự xử lý dữ liệu ở chế độ controlled. Nếu InputNumber thay đổi giá trị hiển thị thì dữ liệu sẽ bị lệch đồng bộ. Điều này cũng có thể gây ra các vấn đề dữ liệu tiềm ẩn khi dùng trong form.\n\n### Tại sao thay đổi động `min` hoặc `max` khiến `value` vượt ngoài khoảng lại không kích hoạt `onChange`?\n\n`onChange` là sự kiện do người dùng kích hoạt. Tự động kích hoạt sẽ khiến các thư viện form không thể phát hiện nguồn gốc của việc thay đổi dữ liệu.\n\n### Tại sao `onBlur` hoặc các sự kiện khác không lấy được giá trị đúng?\n\nGiá trị của InputNumber được bao bọc bởi logic nội bộ. `event.target.value` bạn lấy được từ `onBlur` hoặc sự kiện khác là `value` của phần tử DOM chứ không phải giá trị thực của InputNumber. Ví dụ, nếu bạn đổi định dạng hiển thị qua `formatter` hoặc `decimalSeparator`, bạn sẽ nhận được chuỗi đã định dạng trong DOM. Bạn nên luôn lấy giá trị hiện tại qua `onChange`.\n\n### Tại sao `changeOnWheel` không điều khiển được việc con lăn chuột có thay đổi giá trị hay không?\n\n> Không nên đặt thuộc tính `type`.\n\nComponent InputNumber cho phép bạn dùng mọi thuộc tính của phần tử input và cuối cùng truyền chúng xuống phần tử input. Thuộc tính này cũng sẽ được thêm vào phần tử input khi bạn truyền `type='number'`, từ đó kích hoạt hành vi gốc (cho phép con lăn chuột thay đổi giá trị), nên `changeOnWheel` không thể điều khiển việc con lăn chuột có thay đổi giá trị hay không." : "## Notes\n\nPer the [documentation about inputs](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/number#Using_number_inputs), it appears this community does not support native inclusion of the `type=\"number\"` in the `<Input />` attributes, so please feel free to include it as needed, and be aware that it is heavily suggested that server side validation be utilized, as client side validation can be edited by power users.\n\n## FAQ\n\n### Why `value` can exceed `min` or `max` in control?\n\nDeveloper handle data by their own in control. It will make data out of sync if InputNumber changes display value. It also cause potential data issues when use in form.\n\n### Why dynamic change `min` or `max` which makes `value` out of range will not trigger `onChange`?\n\n`onChange` is user trigger event. Auto-triggering would prevent form libraries from detecting the data modification source.\n\n### Why `onBlur` or other event can not get correct value?\n\nInputNumber's value is wrapped by internal logic. The `event.target.value` you get from `onBlur` or other event is the DOM element's `value` instead of the actual value of InputNumber. For example, if you change the display format through `formatter` or `decimalSeparator`, you will get the formatted string in the DOM. You should always get the current value through `onChange`.\n\n### Why `changeOnWheel` unable to control whether the mouse scroll wheel changes value?\n\n> Do not set the `type` attribute.\n\nThe InputNumber component allows you to use all the attributes of the input element and ultimately pass them to the input element, This attribute will also be added to the input element when you pass in `type='number'`, which will activate native behavior (allowing the mouse wheel to change the value), As a result `changeOnWheel` cannot control whether the mouse wheel changes the value."}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/InputNumber",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Nhập một số trong khoảng cho phép bằng chuột hoặc bàn phím." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"defaultValue":3,"min":1,"max":10,"aria-label":"Number"},
  argTypes: {"changeOnBlur":{"description":"Trigger `onChange` when blur. e.g. reset value in range by blur","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"changeOnWheel":{"description":"Allows control with mouse wheel","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"controls":{"description":"Whether to show `+-` controls, or set custom arrow icons","table":{"type":{"summary":"boolean | { upIcon?: React.ReactNode; downIcon?: React.ReactNode; }"}},"control":{"type":"object"}},"decimalSeparator":{"description":"Decimal separator","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"placeholder":{"description":"Placeholder","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"defaultValue":{"description":"The initial value","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"disabled":{"description":"If the input is disabled","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"formatter":{"description":"Specifies the format of the value presented","table":{"type":{"summary":"function(value: number | string, info: { userTyping: boolean, input: string }): string"}},"control":{"type":"object"}},"keyboard":{"description":"If keyboard behavior is enabled","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"max":{"description":"The max value","table":{"type":{"summary":"number"},"defaultValue":{"summary":"Number.MAX_SAFE_INTEGER"}},"control":{"type":"number"}},"min":{"description":"The min value","table":{"type":{"summary":"number"},"defaultValue":{"summary":"Number.MIN_SAFE_INTEGER"}},"control":{"type":"number"}},"parser":{"description":"Specifies the value extracted from formatter","table":{"type":{"summary":"function(string): number"}},"control":false},"precision":{"description":"The precision of input value. Will use `formatter` when config of `formatter`","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"readOnly":{"description":"If the input is readonly","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"status":{"description":"Set validation status","table":{"type":{"summary":"'error' | 'warning'"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"prefix":{"description":"The prefix icon for the Input","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"suffix":{"description":"The suffix icon for the Input","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"size":{"description":"The height of input box","table":{"type":{"summary":"large | medium | small"}},"control":{"type":"select"},"options":["large","medium","small"]},"step":{"description":"The number to which the current value is increased or decreased. It can be an integer or decimal","table":{"type":{"summary":"number | string"},"defaultValue":{"summary":"1"}},"control":false},"stringMode":{"description":"Set value as string to support high precision decimals. Will return string value by `onChange`","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"mode":{"description":"Show input or spinner","table":{"type":{"summary":"'input' | 'spinner'"},"defaultValue":{"summary":"'input'"}},"control":false},"value":{"description":"The current value of the component","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"variant":{"description":"Variants of Input","table":{"type":{"summary":"outlined | borderless | filled | underlined"},"defaultValue":{"summary":"outlined"}},"control":{"type":"select"},"options":["outlined","borderless","filled","underlined"]},"onChange":{"description":"The callback triggered when the value is changed","table":{"type":{"summary":"function(value: number | string | null)"}},"action":"onChange"},"onPressEnter":{"description":"The callback function that is triggered when Enter key is pressed","table":{"type":{"summary":"function(e)"}},"action":"onPressEnter"},"onStep":{"description":"The callback function that is triggered when click up or down buttons / Keyboard / Wheel","table":{"type":{"summary":"(value: number, info: { offset: number, type: 'up' | 'down', emitter: 'handler' | 'keydown' | 'wheel' }) => void"}},"action":"onStep"}},
  render: (args) => <InputNumber {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[InputNumber, 'InputNumber']]).get(el.type) ?? 'Component'),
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
      description: { story: "Ô nhập chỉ nhận số." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Sizes */
export const Sizes: Story = {
  name: "Sizes",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Ô nhập số có ba kích thước. Mặc định là `32px`. Hai kích thước còn lại là `large` và `small`, tương ứng `40px` và `24px`." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Disabled */
export const Disabled: Story = {
  name: "Disabled",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Nhấp nút để chuyển đổi giữa trạng thái khả dụng và vô hiệu hoá." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** High precision decimals */
export const HighPrecisionDecimals: Story = {
  name: "High precision decimals",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Dùng `stringMode` để hỗ trợ số thập phân độ chính xác cao. Khi đó `onChange` sẽ trả về giá trị dạng chuỗi. Bạn cần polyfill BigInt nếu trình duyệt không hỗ trợ." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Formatter */
export const Formatter: Story = {
  name: "Formatter",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị giá trị theo ngữ cảnh của nó bằng `formatter`, và thường dùng `parser` cùng lúc." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Keyboard */
export const Keyboard: Story = {
  name: "Keyboard",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Điều khiển hành vi bàn phím bằng `keyboard`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Wheel */
export const Wheel: Story = {
  name: "Wheel",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Điều khiển bằng con lăn chuột." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Variants */
export const Variants: Story = {
  name: "Variants",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Các variant của InputNumber, có bốn variant: `outlined` `filled` `borderless` và `underlined`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Spinner */
export const Spinner: Story = {
  name: "Spinner",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Nút tăng giảm số." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Out of range */
export const OutOfRange: Story = {
  name: "Out of range",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị style cảnh báo khi `value` vượt ngoài khoảng cho phép do điều khiển." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Prefix / Suffix */
export const PrefixSuffix: Story = {
  name: "Prefix / Suffix",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Thêm tiền tố hoặc hậu tố bên trong ô nhập." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Thêm trạng thái cho InputNumber bằng `status`, có thể là `error` hoặc `warning`." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Focus */
export const Focus: Story = {
  name: "Focus",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Focus với tuỳ chọn bổ sung." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của InputNumber bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}
