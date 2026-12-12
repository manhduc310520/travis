// Docs page and examples: auto-complete. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import { LocalizedControls, type ArgDocs } from '../../../.storybook/docsBlocks'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import { AutoComplete } from '@fabi/ui'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/options"
import Demo1Source from "./demo/options.tsx?raw"
import Demo2 from "./demo/custom"
import Demo2Source from "./demo/custom.tsx?raw"
import Demo3 from "./demo/non-case-sensitive"
import Demo3Source from "./demo/non-case-sensitive.tsx?raw"
import Demo4 from "./demo/certain-category"
import Demo4Source from "./demo/certain-category.tsx?raw"
import Demo5 from "./demo/uncertain-category"
import Demo5Source from "./demo/uncertain-category.tsx?raw"
import Demo6 from "./demo/status"
import Demo6Source from "./demo/status.tsx?raw"
import Demo7 from "./demo/variant"
import Demo7Source from "./demo/variant.tsx?raw"
import Demo8 from "./demo/allowClear"
import Demo8Source from "./demo/allowClear.tsx?raw"
import Demo9 from "./demo/style-class"
import Demo9Source from "./demo/style-class.tsx?raw"
import Demo10 from "./demo/_semantic"

const css = ""

// Controls table cells of the Vietnamese API table (Language toolbar VN)
const argDocsVi: Record<string, ArgDocs> = {"allowClear":{"description":"Hiển thị nút xoá"},"backfill":{"description":"Có điền lại mục đang chọn vào ô nhập khi dùng bàn phím hay không"},"children":{"description":"Tuỳ chỉnh phần tử input"},"classNames":{"description":"Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"defaultActiveFirstOption":{"description":"Có kích hoạt lựa chọn đầu tiên theo mặc định hay không"},"defaultOpen":{"description":"Trạng thái mở ban đầu của dropdown"},"defaultValue":{"description":"Lựa chọn được chọn ban đầu"},"disabled":{"description":"Có vô hiệu hoá select hay không"},"popupRender":{"description":"Tuỳ chỉnh nội dung dropdown"},"popupMatchSelectWidth":{"description":"Quyết định menu dropdown và ô select có cùng chiều rộng hay không. Mặc định đặt `min-width` bằng ô nhập. Sẽ bị bỏ qua khi giá trị nhỏ hơn chiều rộng select. `false` sẽ tắt virtual scroll"},"getPopupContainer":{"description":"Node cha của dropdown. Mặc định là body, nếu gặp vấn đề định vị khi cuộn, hãy thử đổi sang vùng có thể cuộn và định vị tương đối với nó."},"notFoundContent":{"description":"Chỉ định nội dung hiển thị khi không có kết quả khớp"},"open":{"description":"Trạng thái mở controlled của dropdown"},"options":{"description":"Các lựa chọn của select. Hiệu năng tốt hơn so với khai báo bằng jsx"},"placeholder":{"description":"Placeholder của ô nhập"},"showSearch":{"description":"Cấu hình tìm kiếm"},"status":{"description":"Đặt trạng thái validate"},"size":{"description":"Kích thước của ô nhập"},"value":{"description":"Lựa chọn được chọn"},"styles":{"description":"Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function."},"variant":{"description":"Biến thể của ô nhập"},"virtual":{"description":"Tắt virtual scroll khi đặt là false"},"onBlur":{"description":"Được gọi khi rời khỏi component"},"onChange":{"description":"Được gọi khi chọn một lựa chọn hoặc đổi giá trị ô nhập"},"onOpenChange":{"description":"Được gọi khi dropdown mở"},"onFocus":{"description":"Được gọi khi vào component"},"onSelect":{"description":"Được gọi khi một lựa chọn được chọn. Tham số là value của lựa chọn và instance của lựa chọn"},"onClear":{"description":"Được gọi khi xoá"},"onInputKeyDown":{"description":"Được gọi khi nhấn phím"},"onPopupScroll":{"description":"Được gọi khi dropdown cuộn"}}

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Tự động hoàn thành (autocomplete) cho ô nhập liệu." : "Autocomplete function of input field."}</DocMarkdown>
      <h2 lang="en">Playground</h2>
      <DocMarkdown>{vi ? "Đổi thuộc tính trong bảng bên dưới để xem component thay đổi trực tiếp." : "Change the props in the table below to see the component update live."}</DocMarkdown>
      <DocCanvas of={Playground} sourceState="shown" />
      <LocalizedControls of={Playground} vi={argDocsVi} />
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi cần một ô nhập liệu thay vì một bộ chọn.\n- Khi cần gợi ý nhập liệu hoặc văn bản hỗ trợ.\n\nKhác biệt so với Select:\n\n- AutoComplete là ô nhập liệu có gợi ý bằng văn bản, người dùng có thể gõ tự do. Từ khoá là hỗ trợ **nhập liệu**.\n- Select là chọn trong các lựa chọn cho sẵn. Từ khoá là **chọn**.\n\n## Ví dụ" : "## When To Use\n\n- When you need an input box instead of a selector.\n- When you need input suggestions or helping text.\n\nThe differences with Select are:\n\n- AutoComplete is an input box with text hints, and users can type freely. The keyword is aiding **input**.\n- Select is selecting among given choices. The keyword is **select**.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="auto-complete-demo-basic" title="Basic Usage" of={BasicUsage} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản, đặt nguồn dữ liệu của autocomplete bằng thuộc tính `options`." : "Basic Usage, set data source of autocomplete with `options` property."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="auto-complete-demo-options" title="Customized" of={Customized} code={Demo1Source}>
        <DocMarkdown>{vi ? "Bạn có thể đặt label `Option` tuỳ chỉnh" : "You could set custom `Option` label"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="auto-complete-demo-custom" title="Customize Input Component" of={CustomizeInputComponent} code={Demo2Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh component Input" : "Customize Input Component"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="auto-complete-demo-non-case-sensitive" title="Non-case-sensitive AutoComplete" of={NonCaseSensitiveAutoComplete} code={Demo3Source}>
        <DocMarkdown>{vi ? "AutoComplete không phân biệt hoa thường" : "A non-case-sensitive AutoComplete"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="auto-complete-demo-certain-category" title="Lookup-Patterns - Certain Category" of={LookupPatternsCertainCategory} code={Demo4Source}>
        <DocMarkdown>{vi ? "Minh hoạ Lookup Patterns: Certain Category. Cách dùng cơ bản, đặt các lựa chọn của autocomplete bằng thuộc tính `options`." : "Demonstration of Lookup Patterns: Certain Category. Basic Usage, set options of autocomplete with `options` property."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="auto-complete-demo-uncertain-category" title="Lookup-Patterns - Uncertain Category" of={LookupPatternsUncertainCategory} code={Demo5Source}>
        <DocMarkdown>{vi ? "Minh hoạ Lookup Patterns: Uncertain Category." : "Demonstration of Lookup Patterns: Uncertain Category."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="auto-complete-demo-status" title="Status" of={Status} code={Demo6Source}>
        <DocMarkdown>{vi ? "Thêm trạng thái cho AutoComplete bằng `status`, có thể là `error` hoặc `warning`." : "Add status to AutoComplete with `status`, which could be `error` or `warning`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="auto-complete-demo-variant" title="Variants" of={Variants} code={Demo7Source}>
        <DocMarkdown>{vi ? "Có các biến thể `outlined`, `filled`, `borderless` và `underlined` để chọn." : "There are `outlined`, `filled`, `borderless`, and `underlined` variants to choose from."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="auto-complete-demo-allowclear" title="Customize clear button" of={CustomizeClearButton} code={Demo8Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh nút xoá" : "Customize clear button"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="auto-complete-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo9Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của AutoComplete bằng cách truyền object/function qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of AutoComplete by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| allowClear | Hiển thị nút xoá | boolean \\| { clearIcon?: ReactNode } | false |\n| backfill | Có điền lại mục đang chọn vào ô nhập khi dùng bàn phím hay không | boolean | false |\n| children | Tuỳ chỉnh phần tử input | HTMLInputElement \\| HTMLTextAreaElement \\| React.ReactElement&lt;InputProps> | &lt;Input /> |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - |\n| defaultActiveFirstOption | Có kích hoạt lựa chọn đầu tiên theo mặc định hay không | boolean | true |\n| defaultOpen | Trạng thái mở ban đầu của dropdown | boolean | - |\n| defaultValue | Lựa chọn được chọn ban đầu | string | - |\n| disabled | Có vô hiệu hoá select hay không | boolean | false |\n| popupRender | Tuỳ chỉnh nội dung dropdown | (originNode: ReactElement) => ReactNode | - |\n| popupMatchSelectWidth | Quyết định menu dropdown và ô select có cùng chiều rộng hay không. Mặc định đặt `min-width` bằng ô nhập. Sẽ bị bỏ qua khi giá trị nhỏ hơn chiều rộng select. `false` sẽ tắt virtual scroll | boolean \\| number | true |\n| getPopupContainer | Node cha của dropdown. Mặc định là body, nếu gặp vấn đề định vị khi cuộn, hãy thử đổi sang vùng có thể cuộn và định vị tương đối với nó. | function(triggerNode) | () => document.body |\n| notFoundContent | Chỉ định nội dung hiển thị khi không có kết quả khớp | ReactNode | - |\n| open | Trạng thái mở controlled của dropdown | boolean | - |\n| options | Các lựa chọn của select. Hiệu năng tốt hơn so với khai báo bằng jsx | { label, value }\\[] | - |\n| placeholder | Placeholder của ô nhập | string | - |\n| showSearch | Cấu hình tìm kiếm | true \\| [Object](#showsearch) | true |\n| status | Đặt trạng thái validate | 'error' \\| 'warning' | - |\n| size | Kích thước của ô nhập | `large` \\| `medium` \\| `small` | - |\n| value | Lựa chọn được chọn | string | - |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| variant | Biến thể của ô nhập | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` |\n| virtual | Tắt virtual scroll khi đặt là false | boolean | true |\n| onBlur | Được gọi khi rời khỏi component | function() | - |\n| onChange | Được gọi khi chọn một lựa chọn hoặc đổi giá trị ô nhập | function(value) | - |\n| onOpenChange | Được gọi khi dropdown mở | (open: boolean) => void | - |\n| onFocus | Được gọi khi vào component | function() | - |\n| onSelect | Được gọi khi một lựa chọn được chọn. Tham số là value của lựa chọn và instance của lựa chọn | function(value, option) | - |\n| onClear | Được gọi khi xoá | function | - |\n| onInputKeyDown | Được gọi khi nhấn phím | (event: KeyboardEvent) => void | - |\n| onPopupScroll | Được gọi khi dropdown cuộn | (event: UIEvent) => void | - |\n\n### showSearch\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| filterOption | Nếu true, lọc các lựa chọn theo ô nhập; nếu là function, lọc các lựa chọn theo function đó. Function nhận hai tham số, `inputValue` và `option`, nếu function trả về true, lựa chọn sẽ được đưa vào tập kết quả lọc; ngược lại sẽ bị loại | boolean \\| function(inputValue, option) | true |\n| onSearch | Được gọi khi tìm kiếm các mục | function(value) | - |\n\n## Phương thức\n\n| Tên | Mô tả |\n| ------- | ------------ |\n| blur() | Bỏ focus |\n| focus() | Đặt focus |\n\n## Semantic DOM" : "## API\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| allowClear | Show clear button | boolean \\| { clearIcon?: ReactNode } | false |\n| backfill | If backfill selected item the input when using keyboard | boolean | false |\n| children | Customize input element | HTMLInputElement \\| HTMLTextAreaElement \\| React.ReactElement&lt;InputProps> | &lt;Input /> |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - |\n| defaultActiveFirstOption | Whether active first option by default | boolean | true |\n| defaultOpen | Initial open state of dropdown | boolean | - |\n| defaultValue | Initial selected option | string | - |\n| disabled | Whether disabled select | boolean | false |\n| popupRender | Customize dropdown content | (originNode: ReactElement) => ReactNode | - |\n| popupMatchSelectWidth | Determine whether the dropdown menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll | boolean \\| number | true |\n| getPopupContainer | Parent node of the dropdown. Default to body, if you encountered positioning problems during scroll, try changing to the scrollable area and position relative to it. | function(triggerNode) | () => document.body |\n| notFoundContent | Specify content to show when no result matches | ReactNode | - |\n| open | Controlled open state of dropdown | boolean | - |\n| options | Select options. Will get better perf than jsx definition | { label, value }\\[] | - |\n| placeholder | The placeholder of input | string | - |\n| showSearch | search for configuration | true \\| [Object](#showsearch) | true |\n| status | Set validation status | 'error' \\| 'warning' | - |\n| size | The size of the input box | `large` \\| `medium` \\| `small` | - |\n| value | Selected option | string | - |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - |\n| variant | Variants of input | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` |\n| virtual | Disable virtual scroll when set to false | boolean | true |\n| onBlur | Called when leaving the component | function() | - |\n| onChange | Called when selecting an option or changing an input value | function(value) | - |\n| onOpenChange | Called when dropdown open | (open: boolean) => void | - |\n| onFocus | Called when entering the component | function() | - |\n| onSelect | Called when a option is selected. param is option's value and option instance | function(value, option) | - |\n| onClear | Called when clear | function | - |\n| onInputKeyDown | Called when key pressed | (event: KeyboardEvent) => void | - |\n| onPopupScroll | Called when dropdown scrolls | (event: UIEvent) => void | - |\n\n### showSearch\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| filterOption | If true, filter options by input, if function, filter options against it. The function will receive two arguments, `inputValue` and `option`, if the function returns true, the option will be included in the filtered set; Otherwise, it will be excluded | boolean \\| function(inputValue, option) | true |\n| onSearch | Called when searching items | function(value) | - |\n\n## Methods\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo10 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Select" /></div></DocUnstyled>
      <DocMarkdown>{vi ? "## Câu hỏi thường gặp\n\n### Tại sao hệ thống gõ tổ hợp ký tự (text composition) không hoạt động tốt với onSearch ở chế độ controlled?\n\nHãy dùng `onChange` để quản lý trạng thái điều khiển. `onSearch` dùng cho việc tìm kiếm khi nhập, không giống với `onChange`. Ngoài ra, bấm vào một lựa chọn sẽ không kích hoạt sự kiện `onSearch`.\n\n### Tại sao AutoComplete có open được điều khiển không hiển thị menu thả xuống khi options rỗng?\n\nComponent AutoComplete về bản chất là phần mở rộng của phần tử form Input. Khi thuộc tính `options` rỗng, việc hiển thị văn bản rỗng có thể khiến người dùng tưởng component không hoạt động, trong khi thực tế họ vẫn nhập được văn bản. Để tránh nhầm lẫn, thuộc tính `open` sẽ không hiển thị menu thả xuống khi đặt là `true` mà `options` rỗng. Thuộc tính `open` phải được dùng cùng với thuộc tính `options`." : "## FAQ\n\n### Why doesn't the text composition system work well with onSearch in controlled mode?\n\nPlease use `onChange` to manage control state. `onSearch` is used for searching input which is not the same as `onChange`. Besides, clicking on the option will not trigger the `onSearch` event.\n\n### Why won't a controlled open AutoComplete display a drop-down menu when options are empty?\n\nThe AutoComplete component is essentially an extension of the Input form element. When the `options` property is empty, displaying empty text could mislead the user into believing the component is not operational, when in fact they are still able to input text. To avoid confusion, the `open` property will not display the drop-down menu when set to `true` and in combination with an empty `options` property. The `open` property must be used in conjunction with the `options` property."}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/AutoComplete",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Tự động hoàn thành (autocomplete) cho ô nhập liệu." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Playground: change the props in the Controls panel. */
export const Playground: Story = {
  name: 'Playground',
  args: {"placeholder":"Type a dish","style":{"width":200},"options":[{"value":"Pho"},{"value":"Banh mi"},{"value":"Bun cha"}],"aria-label":"Type a dish"},
  argTypes: {"allowClear":{"description":"Show clear button","table":{"type":{"summary":"boolean | { clearIcon?: ReactNode }"},"defaultValue":{"summary":"false"}},"control":{"type":"object"}},"backfill":{"description":"If backfill selected item the input when using keyboard","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"children":{"description":"Customize input element","table":{"type":{"summary":"HTMLInputElement | HTMLTextAreaElement | React.ReactElement<InputProps>"},"defaultValue":{"summary":"<Input />"}},"control":false},"classNames":{"description":"Customize class for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, string> | (info: { props })=> Record<SemanticDOM, string>"}},"control":false},"defaultActiveFirstOption":{"description":"Whether active first option by default","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"defaultOpen":{"description":"Initial open state of dropdown","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"defaultValue":{"description":"Initial selected option","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"disabled":{"description":"Whether disabled select","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"false"}},"control":{"type":"boolean"}},"popupRender":{"description":"Customize dropdown content","table":{"type":{"summary":"(originNode: ReactElement) => ReactNode"}},"control":false},"popupMatchSelectWidth":{"description":"Determine whether the dropdown menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll","table":{"type":{"summary":"boolean | number"},"defaultValue":{"summary":"true"}},"control":false},"getPopupContainer":{"description":"Parent node of the dropdown. Default to body, if you encountered positioning problems during scroll, try changing to the scrollable area and position relative to it.","table":{"type":{"summary":"function(triggerNode)"},"defaultValue":{"summary":"() => document.body"}},"control":false},"notFoundContent":{"description":"Specify content to show when no result matches","table":{"type":{"summary":"ReactNode"}},"control":{"type":"text"}},"open":{"description":"Controlled open state of dropdown","table":{"type":{"summary":"boolean"}},"control":{"type":"boolean"}},"options":{"description":"Select options. Will get better perf than jsx definition","table":{"type":{"summary":"{ label, value }[]"}},"control":{"type":"object"}},"placeholder":{"description":"The placeholder of input","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"showSearch":{"description":"search for configuration","table":{"type":{"summary":"true | Object"},"defaultValue":{"summary":"true"}},"control":false},"status":{"description":"Set validation status","table":{"type":{"summary":"'error' | 'warning'"}},"control":false},"size":{"description":"The size of the input box","table":{"type":{"summary":"large | medium | small"}},"control":{"type":"select"},"options":["large","medium","small"]},"value":{"description":"Selected option","table":{"type":{"summary":"string"}},"control":{"type":"text"}},"styles":{"description":"Customize inline style for each semantic structure inside the component. Supports object or function.","table":{"type":{"summary":"Record<SemanticDOM, CSSProperties> | (info: { props })=> Record<SemanticDOM, CSSProperties>"}},"control":false},"variant":{"description":"Variants of input","table":{"type":{"summary":"outlined | borderless | filled | underlined"},"defaultValue":{"summary":"outlined"}},"control":{"type":"select"},"options":["outlined","borderless","filled","underlined"]},"virtual":{"description":"Disable virtual scroll when set to false","table":{"type":{"summary":"boolean"},"defaultValue":{"summary":"true"}},"control":{"type":"boolean"}},"onBlur":{"description":"Called when leaving the component","table":{"type":{"summary":"function()"}},"action":"onBlur"},"onChange":{"description":"Called when selecting an option or changing an input value","table":{"type":{"summary":"function(value)"}},"action":"onChange"},"onOpenChange":{"description":"Called when dropdown open","table":{"type":{"summary":"(open: boolean) => void"}},"action":"onOpenChange"},"onFocus":{"description":"Called when entering the component","table":{"type":{"summary":"function()"}},"action":"onFocus"},"onSelect":{"description":"Called when a option is selected. param is option's value and option instance","table":{"type":{"summary":"function(value, option)"}},"action":"onSelect"},"onClear":{"description":"Called when clear","table":{"type":{"summary":"function"}},"action":"onClear"},"onInputKeyDown":{"description":"Called when key pressed","table":{"type":{"summary":"(event: KeyboardEvent) => void"}},"action":"onInputKeyDown"},"onPopupScroll":{"description":"Called when dropdown scrolls","table":{"type":{"summary":"(event: UIEvent) => void"}},"action":"onPopupScroll"}},
  render: (args) => <AutoComplete {...args} />,
  parameters: {
    // the code shown under the Playground: the JSX for the current args (follows the Controls)
    docs: { source: { type: 'dynamic', language: 'tsx' } },
    // its tag names (the components are forwardRef objects without a display name in a build) and props (the
    // Actions spies are not code)
    jsx: {
      displayName: (el: { type: unknown }) => (typeof el.type === 'string' ? el.type : new Map<unknown, string>([[AutoComplete, 'AutoComplete']]).get(el.type) ?? 'Component'),
      filterProps: (value: unknown) => value !== undefined && typeof value !== 'function',
    },
  },
}

/** Basic Usage */
export const BasicUsage: Story = {
  name: "Basic Usage",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng cơ bản, đặt nguồn dữ liệu của autocomplete bằng thuộc tính `options`." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Customized */
export const Customized: Story = {
  name: "Customized",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể đặt label `Option` tuỳ chỉnh" },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Customize Input Component */
export const CustomizeInputComponent: Story = {
  name: "Customize Input Component",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh component Input" },
      source: { code: Demo2Source, language: 'tsx' },
    },
    // a11y exception: the component sets role=combobox on the custom TextArea
    a11y: { config: { rules: [{"id":"aria-allowed-role","enabled":false}] } },
  },
}

/** Non-case-sensitive AutoComplete */
export const NonCaseSensitiveAutoComplete: Story = {
  name: "Non-case-sensitive AutoComplete",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "AutoComplete không phân biệt hoa thường" },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Lookup-Patterns - Certain Category */
export const LookupPatternsCertainCategory: Story = {
  name: "Lookup-Patterns - Certain Category",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Minh hoạ Lookup Patterns: Certain Category. Cách dùng cơ bản, đặt các lựa chọn của autocomplete bằng thuộc tính `options`." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Lookup-Patterns - Uncertain Category */
export const LookupPatternsUncertainCategory: Story = {
  name: "Lookup-Patterns - Uncertain Category",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Minh hoạ Lookup Patterns: Uncertain Category." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Thêm trạng thái cho AutoComplete bằng `status`, có thể là `error` hoặc `warning`." },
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
      description: { story: "Có các biến thể `outlined`, `filled`, `borderless` và `underlined` để chọn." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Customize clear button */
export const CustomizeClearButton: Story = {
  name: "Customize clear button",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh nút xoá" },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của AutoComplete bằng cách truyền object/function qua `classNames` và `styles`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}
