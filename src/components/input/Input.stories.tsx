// Docs page and examples: input. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { Input } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/size"
import Demo1Source from "./demo/size.tsx?raw"
import Demo2 from "./demo/variant"
import Demo2Source from "./demo/variant.tsx?raw"
import Demo3 from "./demo/compact-style"
import Demo3Source from "./demo/compact-style.tsx?raw"
import Demo4 from "./demo/search-input"
import Demo4Source from "./demo/search-input.tsx?raw"
import Demo5 from "./demo/search-input-loading"
import Demo5Source from "./demo/search-input-loading.tsx?raw"
import Demo6 from "./demo/textarea"
import Demo6Source from "./demo/textarea.tsx?raw"
import Demo7 from "./demo/autosize-textarea"
import Demo7Source from "./demo/autosize-textarea.tsx?raw"
import Demo8 from "./demo/otp"
import Demo8Source from "./demo/otp.tsx?raw"
import Demo9 from "./demo/tooltip"
import Demo9Source from "./demo/tooltip.tsx?raw"
import Demo10 from "./demo/presuffix"
import Demo10Source from "./demo/presuffix.tsx?raw"
import Demo11 from "./demo/password-input"
import Demo11Source from "./demo/password-input.tsx?raw"
import Demo12 from "./demo/allowClear"
import Demo12Source from "./demo/allowClear.tsx?raw"
import Demo13 from "./demo/show-count"
import Demo13Source from "./demo/show-count.tsx?raw"
import Demo14 from "./demo/advance-count"
import Demo14Source from "./demo/advance-count.tsx?raw"
import Demo15 from "./demo/status"
import Demo15Source from "./demo/status.tsx?raw"
import Demo16 from "./demo/focus"
import Demo16Source from "./demo/focus.tsx?raw"
import Demo17 from "./demo/style-class"
import Demo17Source from "./demo/style-class.tsx?raw"
import Demo18 from "./demo/_semantic_input"
import Demo19 from "./demo/_semantic_textarea"
import Demo20 from "./demo/_semantic_search"
import Demo21 from "./demo/_semantic_password"
import Demo22 from "./demo/_semantic_otp"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"allowClear":{"description":"Có hiển thị icon xoá để xoá nội dung nhập hay không"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"count":{"description":"Cấu hình đếm ký tự"},"defaultValue":{"description":"Nội dung nhập ban đầu"},"disabled":{"description":"Input có bị vô hiệu hoá hay không"},"id":{"description":"ID của input"},"maxLength":{"description":"Số ký tự tối đa trong Input"},"prefix":{"description":"Icon prefix của Input"},"showCount":{"description":"Có hiển thị số ký tự hay không"},"status":{"description":"Đặt trạng thái validate"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"size":{"description":"Kích thước của ô input. Lưu ý: trong ngữ cảnh form, kích thước `medium` được sử dụng"},"suffix":{"description":"Icon suffix của Input"},"type":{"description":"Kiểu của input, xem: [MDN](https://developer.mozilla.org/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types)( dùng `Input.TextArea` thay cho `type=\"textarea\"`)"},"value":{"description":"Giá trị nội dung nhập"},"variant":{"description":"Biến thể của Input"},"onChange":{"description":"Hàm callback khi người dùng nhập"},"onPressEnter":{"description":"Hàm callback được kích hoạt khi nhấn phím Enter"},"onClear":{"description":"Hàm callback khi bấm nút xoá"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Nhập nội dung bằng chuột hoặc bàn phím, là dạng bao bọc trường form cơ bản nhất." : "Through mouse or keyboard input content, it is the most basic form field wrapper."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Cần người dùng nhập liệu vào một trường form.\n- Cần một ô nhập tìm kiếm.\n\n## Ví dụ" : "## When To Use\n\n- A user input in a form field is needed.\n- A search input is required.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="input-demo-basic" title="Basic usage" of={BasicUsage} code={Demo0Source}>
        <DocMarkdown>{vi ? "Ví dụ cách dùng cơ bản." : "Basic usage example."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-size" title="Three sizes of Input" of={ThreeSizesOfInput} code={Demo1Source}>
        <DocMarkdown>{vi ? "Ô Input có ba kích thước: `large` (40px), `medium` (32px) và `small` (24px)." : "There are three sizes of an Input box: `large` (40px), `medium` (32px) and `small` (24px)."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-variant" title="Variants" of={Variants} code={Demo2Source}>
        <DocMarkdown>{vi ? "Các biến thể của Input, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." : "Variants of Input, there are four variants: `outlined` `filled` `borderless` and `underlined`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-compact-style" title="Compact Style" of={CompactStyle} code={Demo3Source}>
        <DocMarkdown>{vi ? "Dùng Space.Compact để tạo kiểu compact, xem tài liệu Space.Compact để biết thêm." : "Use Space.Compact create compact style, See the Space.Compact documentation for more."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-search-input" title="Search box" of={SearchBox} code={Demo4Source}>
        <DocMarkdown>{vi ? "Ví dụ tạo ô tìm kiếm bằng cách nhóm một input tiêu chuẩn với nút tìm kiếm." : "Example of creating a search box by grouping a standard input with a search button."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-search-input-loading" title="Search box with loading" of={SearchBoxWithLoading} code={Demo5Source}>
        <DocMarkdown>{vi ? "Hiển thị đang tải khi onSearch." : "Search loading when onSearch."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-textarea" title="TextArea" of={TextArea} code={Demo6Source}>
        <DocMarkdown>{vi ? "Dùng để nhập nhiều dòng." : "For multi-line input."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-autosize-textarea" title="Autosizing the height to fit the content" of={AutosizingTheHeightToFitTheContent} code={Demo7Source}>
        <DocMarkdown>{vi ? "Prop `autoSize` của `Input` kiểu `textarea` giúp chiều cao tự động điều chỉnh theo nội dung. Có thể truyền một object tuỳ chọn vào `autoSize` để chỉ định số dòng tối thiểu và tối đa mà textarea sẽ tự điều chỉnh." : "`autoSize` prop for a `textarea` type of `Input` makes the height to automatically adjust based on the content. An option object can be provided to `autoSize` to specify the minimum and maximum number of lines the textarea will automatically adjust."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-otp" title="OTP" of={OTP} code={Demo8Source}>
        <DocMarkdown>{vi ? "Ô nhập mật khẩu dùng một lần (OTP)." : "One time password input."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-tooltip" title="Format Tooltip Input" of={FormatTooltipInput} code={Demo9Source}>
        <DocMarkdown>{vi ? "Bạn có thể dùng Input kết hợp với component Tooltip để tạo Numeric Input, giúp hiển thị nội dung rất dài với trải nghiệm tốt." : "You can use the Input in conjunction with Tooltip component to create a Numeric Input, which can provide a good experience for extra-long content display."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-presuffix" title="prefix and suffix" of={PrefixAndSuffix} code={Demo10Source}>
        <DocMarkdown>{vi ? "Thêm icon prefix hoặc suffix bên trong input. Input.Password cũng nhận `suffix`." : "Add a prefix or suffix icons inside input. Input.Password also accepts `suffix`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-password-input" title="Password box" of={PasswordBox} code={Demo11Source}>
        <DocMarkdown>{vi ? "Input kiểu mật khẩu." : "Input type of password."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-allowclear" title="With clear icon" of={WithClearIcon} code={Demo12Source}>
        <DocMarkdown>{vi ? "Ô input có icon xoá, bấm icon để xoá toàn bộ nội dung." : "Input box with the remove icon, click the icon to delete everything."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-show-count" title="With character counting" of={WithCharacterCounting} code={Demo13Source}>
        <DocMarkdown>{vi ? "Hiển thị bộ đếm ký tự." : "Show character counting."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-advance-count" title="Custom count logic" of={CustomCountLogic} code={Demo14Source}>
        <DocMarkdown>{vi ? "Trong một số trường hợp cần tuỳ chỉnh cách đếm (ví dụ độ dài emoji được tính là 1), có thể thực hiện qua thuộc tính `count`. Dùng thuộc tính `count.max` để vượt giới hạn của `maxLength` gốc." : "It is necessary to customize the counting ability in some scenarios (such as emoji length is counted as 1), which can be achieved through the `count` attribute. Use `count.max` attribute exceeds the limit of the native `maxLength`."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>runes2</code></p>
      </DemoBox>
      <DemoBox id="input-demo-status" title="Status" of={Status} code={Demo15Source}>
        <DocMarkdown>{vi ? "Thêm trạng thái cho Input bằng `status`, có thể là `error` hoặc `warning`." : "Add status to Input with `status`, which could be `error` or `warning`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-focus" title="Focus" of={Focus} code={Demo16Source}>
        <DocMarkdown>{vi ? "Focus với tuỳ chọn bổ sung." : "Focus with additional option."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="input-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo17Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#input) của Input bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#input) style of Input by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Input\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| allowClear | Có hiển thị icon xoá để xoá nội dung nhập hay không | boolean \\| { clearIcon: ReactNode, disabled?: boolean } | - | ✓ |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#input), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#input), string> | - | ✓ |\n| count | Cấu hình đếm ký tự | [CountConfig](#countconfig) | - | × |\n| defaultValue | Nội dung nhập ban đầu | string | - | × |\n| disabled | Input có bị vô hiệu hoá hay không | boolean | false | × |\n| id | ID của input | string | - | × |\n| maxLength | Số ký tự tối đa trong Input | number | - | × |\n| prefix | Icon prefix của Input | ReactNode | - | × |\n| showCount | Có hiển thị số ký tự hay không | boolean \\| { formatter: (info: { value: string, count: number, maxLength?: number }) => ReactNode } | false | × |\n| status | Đặt trạng thái validate | 'error' \\| 'warning' | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#input), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#input), CSSProperties> | - | ✓ |\n| size | Kích thước của ô input. Lưu ý: trong ngữ cảnh form, kích thước `medium` được sử dụng | `large` \\| `medium` \\| `small` | - | × |\n| suffix | Icon suffix của Input | ReactNode | - | × |\n| type | Kiểu của input, xem: [MDN](https://developer.mozilla.org/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types)( dùng `Input.TextArea` thay cho `type=\"textarea\"`) | string | `text` | × |\n| value | Giá trị nội dung nhập | string | - | × |\n| variant | Biến thể của Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onChange | Hàm callback khi người dùng nhập | function(e) | - | × |\n| onPressEnter | Hàm callback được kích hoạt khi nhấn phím Enter | function(e) | - | × |\n| onClear | Hàm callback khi bấm nút xoá | () => void | - | × |\n\n> Khi `Input` được dùng trong ngữ cảnh `Form.Item`, nếu `Form.Item` có props `id` thì các props `value`, `defaultValue` và `id` của `Input` sẽ được đặt tự động.\n\nCác props còn lại của Input hoàn toàn giống với [input](https://react.dev/reference/react-dom/components/input) gốc.\n\n#### CountConfig\n\n" : "## API\n\n### Input\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| allowClear | Whether to show a clear icon to remove input content | boolean \\| { clearIcon: ReactNode, disabled?: boolean } | - | ✓ |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#input), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#input), string> | - | ✓ |\n| count | Character count config | [CountConfig](#countconfig) | - | × |\n| defaultValue | The initial input content | string | - | × |\n| disabled | Whether the input is disabled | boolean | false | × |\n| id | The ID for input | string | - | × |\n| maxLength | The maximum number of characters in Input | number | - | × |\n| prefix | The prefix icon for the Input | ReactNode | - | × |\n| showCount | Whether to show character count | boolean \\| { formatter: (info: { value: string, count: number, maxLength?: number }) => ReactNode } | false | × |\n| status | Set validation status | 'error' \\| 'warning' | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#input), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#input), CSSProperties> | - | ✓ |\n| size | The size of the input box. Note: in the context of a form, the `medium` size is used | `large` \\| `medium` \\| `small` | - | × |\n| suffix | The suffix icon for the Input | ReactNode | - | × |\n| type | The type of input, see: [MDN](https://developer.mozilla.org/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types)( use `Input.TextArea` instead of `type=\"textarea\"`) | string | `text` | × |\n| value | The input content value | string | - | × |\n| variant | Variants of Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| onChange | Callback when user input | function(e) | - | × |\n| onPressEnter | The callback function that is triggered when Enter key is pressed | function(e) | - | × |\n| onClear | Callback when click the clear button | () => void | - | × |\n\n> When `Input` is used in a `Form.Item` context, if the `Form.Item` has the `id` props defined then `value`, `defaultValue`, and `id` props of `Input` are automatically set.\n\nThe rest of the props of Input are exactly the same as the original [input](https://react.dev/reference/react-dom/components/input).\n\n#### CountConfig\n\n", "```tsx\ninterface CountConfig {\n  // Max character count. Different from the native `maxLength`, it will be marked warning but not truncated\n  max?: number;\n  // Custom character count, for example, the standard emoji length is greater than 1, you can customize the counting strategy to change it to 1\n  strategy?: (value: string) => number;\n  // Same as `showCount`\n  show?: boolean | ((args: { value: string; count: number; maxLength?: number }) => ReactNode);\n  // Custom clipping logic when the number of characters exceeds `count.max`, no clipping when not configured\n  exceedFormatter?: (value: string, config: { max: number }) => string;\n}\n```", vi ? "\n\n### Input.TextArea\n\nGiống Input, và thêm:\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| autoSize | Tính năng tự động điều chỉnh chiều cao, có thể đặt là true \\| false hoặc một object { minRows: 2, maxRows: 6 } | boolean \\| object | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#inputtextarea), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputtextarea), string> | - | ✓ |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#inputtextarea), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputtextarea), CSSProperties> | - | ✓ |\n\nCác props còn lại của `Input.TextArea` giống với [textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea) gốc.\n\n### Input.Search\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#inputsearch), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputsearch), string> | - | ✓ |\n| enterButton | false hiển thị màu nút mặc định, true dùng màu primary, hoặc bạn có thể truyền nút tuỳ chỉnh. Xung đột với addonAfter. | ReactNode | false | × |\n| loading | Ô tìm kiếm có trạng thái đang tải | boolean | false | × |\n| onSearch | Hàm callback được kích hoạt khi bấm icon tìm kiếm, icon xoá hoặc nhấn phím Enter | function(value, event, { source: \"input\" \\| \"clear\" }) | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#inputsearch), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputsearch), CSSProperties> | - | ✓ |\n| searchIcon | Tuỳ chỉnh icon tìm kiếm | ReactNode | - | ✓ |\n| variant | Biến thể của Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n\nHỗ trợ tất cả props của `Input`.\n\n### Input.Password\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| classNames | Class của Semantic DOM | Record&lt;[SemanticDOM](#inputpassword), string> | - | ✓ |\n| iconRender | Nút chuyển đổi tuỳ chỉnh | (visible) => ReactNode | (visible) => (visible ? &lt;EyeOutlined /> : &lt;EyeInvisibleOutlined />) | ✓ |\n| styles | Style của Semantic DOM | Record&lt;[SemanticDOM](#inputpassword), CSSProperties> | - | ✓ |\n| variant | Biến thể của Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| visibilityToggle | Có hiển thị nút chuyển đổi hoặc điều khiển việc hiện mật khẩu hay không | boolean \\| [VisibilityToggle](#visibilitytoggle) | true | × |\n\n### Input.OTP\n\n> Lưu ý cho developer\n>\n> Khi prop `mask` là string, chúng tôi khuyên nên nhận một ký tự hoặc một emoji. Nếu truyền nhiều ký tự hoặc nhiều emoji, sẽ có cảnh báo được đưa ra.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| autoComplete | Thuộc tính autocomplete cho các phần tử input, ví dụ `one-time-code` để tự điền OTP | string | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#inputotp), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputotp), string> | - | ✓ |\n| defaultValue | Giá trị mặc định | string | - | × |\n| disabled | Input có bị vô hiệu hoá hay không | boolean | false | × |\n| formatter | Định dạng hiển thị, các ô trống sẽ được điền bằng ` ` | (value: string) => string | - | × |\n| separator | render dấu phân cách sau ô input ở chỉ số được chỉ định | ReactNode \\|((i: number) => ReactNode) | - | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#inputotp), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputotp), CSSProperties> | - | ✓ |\n| mask | Tuỳ chỉnh hiển thị, giá trị gốc sẽ không bị thay đổi | boolean \\| string | `false` | × |\n| length | Số lượng phần tử input | number | 6 | × |\n| status | Đặt trạng thái validate | 'error' \\| 'warning' | - | × |\n| size | Kích thước của ô input | `small` \\| `medium` \\| `large` | `medium` | × |\n| variant | Biến thể của Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| value | Giá trị nội dung nhập | string | - | × |\n| onChange | Kích hoạt khi tất cả các ô đã được điền | (value: string) => void | - | × |\n| onInput | Kích hoạt khi giá trị nhập thay đổi | (value: string[]) => void | - | × |\n\n#### VisibilityToggle\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| tabIndex | Đặt `tabIndex` của nút chuyển đổi | number | 0 |\n| visible | Mật khẩu đang hiện hay ẩn | boolean | false |\n| onVisibleChange | Hàm callback chạy khi trạng thái hiển thị của mật khẩu thay đổi | (visible) => void | - |\n\n#### Phương thức của Input\n\n| Tên | Mô tả | Tham số |\n| --- | --- | --- |\n| blur | Bỏ focus | - |\n| focus | Đặt focus | (option?: { preventScroll?: boolean, cursor?: 'start' \\| 'end' \\| 'all' }) |\n\n## Semantic DOM\n\n### Input" : "\n\n### Input.TextArea\n\nSame as Input, and more:\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| autoSize | Height auto size feature, can be set to true \\| false or an object { minRows: 2, maxRows: 6 } | boolean \\| object | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#inputtextarea), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputtextarea), string> | - | ✓ |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#inputtextarea), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputtextarea), CSSProperties> | - | ✓ |\n\nThe rest of the props of `Input.TextArea` are the same as the original [textarea](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/textarea).\n\n### Input.Search\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#inputsearch), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputsearch), string> | - | ✓ |\n| enterButton | false displays the default button color, true uses the primary color, or you can provide a custom button. Conflicts with addonAfter. | ReactNode | false | × |\n| loading | Search box with loading | boolean | false | × |\n| onSearch | The callback function triggered when you click on the search-icon, the clear-icon or press the Enter key | function(value, event, { source: \"input\" \\| \"clear\" }) | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#inputsearch), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputsearch), CSSProperties> | - | ✓ |\n| searchIcon | Customize the search icon | ReactNode | - | ✓ |\n| variant | Variants of Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n\nSupports all props of `Input`.\n\n### Input.Password\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| classNames | Semantic DOM class | Record&lt;[SemanticDOM](#inputpassword), string> | - | ✓ |\n| iconRender | Custom toggle button | (visible) => ReactNode | (visible) => (visible ? &lt;EyeOutlined /> : &lt;EyeInvisibleOutlined />) | ✓ |\n| styles | Semantic DOM style | Record&lt;[SemanticDOM](#inputpassword), CSSProperties> | - | ✓ |\n| variant | Variants of Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| visibilityToggle | Whether show toggle button or control password visible | boolean \\| [VisibilityToggle](#visibilitytoggle) | true | × |\n\n### Input.OTP\n\n> Notes for developers\n>\n> When the `mask` prop is string, we recommend receiving a single character or a single emoji. If multiple characters or multiple emoji are passed, a warning will be thrown.\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| autoComplete | The autocomplete attribute for input elements, e.g. `one-time-code` for OTP autofill | string | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#inputotp), string> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputotp), string> | - | ✓ |\n| defaultValue | Default value | string | - | × |\n| disabled | Whether the input is disabled | boolean | false | × |\n| formatter | Format display, blank fields will be filled with ` ` | (value: string) => string | - | × |\n| separator | render the separator after the input box of the specified index | ReactNode \\|((i: number) => ReactNode) | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#inputotp), CSSProperties> \\| (info: { props }) => Record&lt;[SemanticDOM](#inputotp), CSSProperties> | - | ✓ |\n| mask | Custom display, the original value will not be modified | boolean \\| string | `false` | × |\n| length | The number of input elements | number | 6 | × |\n| status | Set validation status | 'error' \\| 'warning' | - | × |\n| size | The size of the input box | `small` \\| `medium` \\| `large` | `medium` | × |\n| variant | Variants of Input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| value | The input content value | string | - | × |\n| onChange | Trigger when all the fields are filled | (value: string) => void | - | × |\n| onInput | Trigger when the input value changes | (value: string[]) => void | - | × |\n\n#### VisibilityToggle\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| tabIndex | Set the `tabIndex` of the toggle button | number | 0 |\n| visible | Whether the password is show or hide | boolean | false |\n| onVisibleChange | Callback executed when visibility of the password is changed | (visible) => void | - |\n\n#### Input Methods\n\n| Name | Description | Parameters |\n| --- | --- | --- |\n| blur | Remove focus | - |\n| focus | Get focus | (option?: { preventScroll?: boolean, cursor?: 'start' \\| 'end' \\| 'all' }) |\n\n## Semantic DOM\n\n### Input"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo18 /></div></DocUnstyled>
      <DocMarkdown>{"### Input.TextArea"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo19 /></div></DocUnstyled>
      <DocMarkdown>{"### Input.Search"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo20 /></div></DocUnstyled>
      <DocMarkdown>{"### Input.Password"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo21 /></div></DocUnstyled>
      <DocMarkdown>{"### Input.OTP"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo22 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Input" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Tại sao Input mất focus khi thay đổi `prefix/suffix/showCount`\n\nKhi Input thêm hoặc bỏ `prefix/suffix/showCount` một cách động, React sẽ tạo lại cấu trúc dom và input mới sẽ không được focus. Bạn có thể đặt một phần tử `<span />` rỗng để giữ nguyên cấu trúc dom:\n\n" : "## FAQ\n\n### Why Input loses focus when change `prefix/suffix/showCount`\n\nWhen Input dynamic add or remove `prefix/suffix/showCount` will make React recreate the dom structure and new input will be not focused. You can set an empty `<span />` element to keep the dom structure:\n\n", "```jsx\nconst suffix = condition ? <Icon type=\"smile\" /> : <span />;\n\n<Input suffix={suffix} />;\n```", vi ? "\n\n### Tại sao TextArea ở chế độ controlled có thể làm `value` vượt quá `maxLength`?\n\nKhi ở chế độ controlled, component nên hiển thị đúng như giá trị được đặt, để tránh giá trị submit không khớp với giá trị lưu trong Form." : "\n\n### Why TextArea in control can make `value` exceed `maxLength`?\n\nWhen in control, component should show as what it set to avoid submit value not align with store value in Form."].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Input",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Nhập nội dung bằng chuột hoặc bàn phím, là dạng bao bọc trường form cơ bản nhất." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"placeholder":"Type here","style":{"width":240},"aria-label":"Type here"},
  argTypes: {"allowClear":{"description":"Whether to show a clear icon to remove input content","table":{"type":{"summary":"boolean | { clearIcon: ReactNode, disabled?: boolean }"}},"control":{"type":"object"}},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"count":{"description":"Character count config","table":{"type":{"summary":"CountConfig"}},"control":false},"defaultValue":{"description":"The initial input content","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"disabled":{"description":"Whether the input is disabled","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"id":{"description":"The ID for input","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"maxLength":{"description":"The maximum number of characters in Input","table":{"type":{"summary":"number"}},"control":{"type":"number"}},"prefix":{"description":"The prefix icon for the Input","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"showCount":{"description":"Whether to show character count","table":{"type":{"summary":"boolean | { formatter: (info: { value: string, count: number, maxLength?: number }) => ReactNode }"},"defaultValue":{"summary":"false"}},"control":false},"status":{"description":"Set validation status","table":{"type":{"summary":"'error' | 'warning'"}},"control":false},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"size":{"description":"The size of the input box. Note: in the context of a form, the `medium` size is used","table":{"type":{"summary":"large | medium | small"}},"control":{"type":"select"},"options":["large","medium","small"]},"suffix":{"description":"The suffix icon for the Input","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"type":{"description":"The type of input, see: [MDN](https://developer.mozilla.org/docs/Web/HTML/Element/input#Form_%3Cinput%3E_types)( use `Input.TextArea` instead of `type=\"textarea\"`)","table":{"type":{"summary":"string"},"defaultValue":{"summary":"text"}},"control":{"type":"text"}},"value":{"description":"The input content value","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"variant":{"description":"Variants of Input","table":{"type":{"summary":"outlined | borderless | filled | underlined"},"defaultValue":{"summary":"outlined"}},"control":{"type":"select"},"options":["outlined","borderless","filled","underlined"]},"onChange":{"description":"Callback when user input","table":{"type":{"summary":"function(e)"}},"action":"onChange"},"onPressEnter":{"description":"The callback function that is triggered when Enter key is pressed","table":{"type":{"summary":"function(e)"}},"action":"onPressEnter"},"onClear":{"description":"Callback when click the clear button","table":{"type":{"summary":"() => void"}},"action":"onClear"}},
  render: (args) => <Input {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[Input, 'Input']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic usage */
export const BasicUsage: Story = {
  name: "Basic usage",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Ví dụ cách dùng cơ bản." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Three sizes of Input */
export const ThreeSizesOfInput: Story = {
  name: "Three sizes of Input",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Ô Input có ba kích thước: `large` (40px), `medium` (32px) và `small` (24px)." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Variants */
export const Variants: Story = {
  name: "Variants",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Các biến thể của Input, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Compact Style */
export const CompactStyle: Story = {
  name: "Compact Style",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Dùng Space.Compact để tạo kiểu compact, xem tài liệu Space.Compact để biết thêm." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Search box */
export const SearchBox: Story = {
  name: "Search box",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Ví dụ tạo ô tìm kiếm bằng cách nhóm một input tiêu chuẩn với nút tìm kiếm." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Search box with loading */
export const SearchBoxWithLoading: Story = {
  name: "Search box with loading",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị đang tải khi onSearch." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** TextArea */
export const TextArea: Story = {
  name: "TextArea",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Dùng để nhập nhiều dòng." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Autosizing the height to fit the content */
export const AutosizingTheHeightToFitTheContent: Story = {
  name: "Autosizing the height to fit the content",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Prop `autoSize` của `Input` kiểu `textarea` giúp chiều cao tự động điều chỉnh theo nội dung. Có thể truyền một object tuỳ chọn vào `autoSize` để chỉ định số dòng tối thiểu và tối đa mà textarea sẽ tự điều chỉnh." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** OTP */
export const OTP: Story = {
  name: "OTP",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Ô nhập mật khẩu dùng một lần (OTP)." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Format Tooltip Input */
export const FormatTooltipInput: Story = {
  name: "Format Tooltip Input",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể dùng Input kết hợp với component Tooltip để tạo Numeric Input, giúp hiển thị nội dung rất dài với trải nghiệm tốt." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** prefix and suffix */
export const PrefixAndSuffix: Story = {
  name: "prefix and suffix",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Thêm icon prefix hoặc suffix bên trong input. Input.Password cũng nhận `suffix`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Password box */
export const PasswordBox: Story = {
  name: "Password box",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Input kiểu mật khẩu." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** With clear icon */
export const WithClearIcon: Story = {
  name: "With clear icon",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Ô input có icon xoá, bấm icon để xoá toàn bộ nội dung." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** With character counting */
export const WithCharacterCounting: Story = {
  name: "With character counting",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị bộ đếm ký tự." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Custom count logic */
export const CustomCountLogic: Story = {
  name: "Custom count logic",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Trong một số trường hợp cần tuỳ chỉnh cách đếm (ví dụ độ dài emoji được tính là 1), có thể thực hiện qua thuộc tính `count`. Dùng thuộc tính `count.max` để vượt giới hạn của `maxLength` gốc." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo15 />,
  parameters: {
    docs: {
      description: { story: "Thêm trạng thái cho Input bằng `status`, có thể là `error` hoặc `warning`." },
      source: { code: Demo15Source, language: 'tsx' },
    },
  },
}

/** Focus */
export const Focus: Story = {
  name: "Focus",
  render: () => <Demo16 />,
  parameters: {
    docs: {
      description: { story: "Focus với tuỳ chọn bổ sung." },
      source: { code: Demo16Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo17 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#input) của Input bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo17Source, language: 'tsx' },
    },
  },
}
