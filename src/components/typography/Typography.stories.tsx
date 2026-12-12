// Docs page and examples: typography. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/title"
import Demo1Source from "./demo/title.tsx?raw"
import Demo2 from "./demo/text"
import Demo2Source from "./demo/text.tsx?raw"
import Demo3 from "./demo/editable"
import Demo3Source from "./demo/editable.tsx?raw"
import Demo4 from "./demo/copyable"
import Demo4Source from "./demo/copyable.tsx?raw"
import Demo5 from "./demo/ellipsis"
import Demo5Source from "./demo/ellipsis.tsx?raw"
import Demo6 from "./demo/ellipsis-controlled"
import Demo6Source from "./demo/ellipsis-controlled.tsx?raw"
import Demo7 from "./demo/ellipsis-middle"
import Demo7Source from "./demo/ellipsis-middle.tsx?raw"
import Demo8 from "./demo/suffix"
import Demo8Source from "./demo/suffix.tsx?raw"
import Demo9 from "./demo/table"
import Demo9Source from "./demo/table.tsx?raw"
import Demo10 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Viết văn bản cơ bản, gồm tiêu đề, nội dung chính, danh sách, v.v." : "Basic text writing, including headings, body text, lists, and more."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n- Khi cần hiển thị tiêu đề hoặc nội dung đoạn văn trong Bài viết/Blog/Ghi chú.\n- Khi cần văn bản có thể sao chép/chỉnh sửa/rút gọn (ellipsis).\n\n## Ví dụ" : "## When To Use\n\n- When you need to display a title or paragraph contents in Articles/Blogs/Notes.\n- When you need copyable/editable/ellipsis texts.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="typography-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Hiển thị tài liệu mẫu." : "Display the document sample."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="typography-demo-title" title="Title Component" of={TitleComponent} code={Demo1Source}>
        <DocMarkdown>{vi ? "Hiển thị tiêu đề ở các cấp khác nhau." : "Display title in different levels."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="typography-demo-text" title="Text and Link Component" of={TextAndLinkComponent} code={Demo2Source}>
        <DocMarkdown>{vi ? "Cung cấp nhiều kiểu văn bản và một liên kết." : "Provides multiple types of text and a link."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="typography-demo-editable" title="Editable" of={Editable} code={Demo3Source}>
        <DocMarkdown>{vi ? "Cho phép chỉnh sửa Typography." : "Makes Typography editable."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="typography-demo-copyable" title="Copyable" of={Copyable} code={Demo4Source}>
        <DocMarkdown>{vi ? "Cho phép sao chép Typography với các tuỳ chọn cấu hình liên quan." : "Makes Typography copyable with related configuration options."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="typography-demo-ellipsis" title="Ellipsis" of={Ellipsis} code={Demo5Source}>
        <DocMarkdown>{vi ? "Hỗ trợ rút gọn nhiều dòng. Bạn có thể dùng `tooltip` để cấu hình tooltip cho phần rút gọn. Nên dùng thuộc tính `expandable` khi có nhiều nội dung." : "Multiple line ellipsis support. You can use `tooltip` to configure ellipsis tooltip. The `expandable` property is recommended when you have lots of content."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="typography-demo-ellipsis-controlled" title="Controlled ellipsis expand/collapse" of={ControlledEllipsisExpandCollapse} code={Demo6Source}>
        <DocMarkdown>{vi ? "Rút gọn văn bản nhiều dòng theo chế độ controlled." : "Controlled multi line text omission."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="typography-demo-ellipsis-middle" title="Ellipsis from middle" of={EllipsisFromMiddle} code={Demo7Source}>
        <DocMarkdown>{vi ? "Bạn có thể rút gọn nội dung từ giữa bằng cách tuỳ chỉnh `ellipsis={{ suffix: ... }}`." : "You can ellipsis content from middle by customize `ellipsis={{ suffix: ... }}`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="typography-demo-suffix" title="suffix" of={Suffix} code={Demo8Source}>
        <DocMarkdown>{vi ? "Thêm hỗ trợ suffix cho phần rút gọn." : "Add suffix ellipsis support."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="typography-demo-table" title="Table" of={Table} code={Demo9Source}>
        <DocMarkdown>{vi ? "Cung cấp style mặc định cho phần tử `<table>` gốc trong Typography, phù hợp để hiển thị nội dung dạng bảng trong tài liệu (như bảng giá, bảng so sánh, v.v.) mà không cần dùng component Table đầy đủ." : "Provides default styles for native `<table>` elements within Typography, suitable for displaying tabular content in documents (such as pricing tables, comparison charts, etc.) without using the full Table component."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Typography.Text\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| actions | Cấu hình thanh thao tác | [actions](#actions) | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| code | Kiểu chữ code | boolean | false | × |\n| copyable | Có cho phép sao chép hay không, tuỳ chỉnh bằng cách truyền object | boolean \\| [copyable](#copyable) | false | × |\n| delete | Style gạch ngang (đã xoá) | boolean | false | × |\n| disabled | Nội dung bị vô hiệu hoá | boolean | false | × |\n| editable | Có cho phép chỉnh sửa hay không. Có thể điều khiển trạng thái chỉnh sửa khi truyền object | boolean \\| [editable](#editable) | false | × |\n| ellipsis | Hiển thị dấu ba chấm khi văn bản bị tràn, không thể cấu hình expandable, rows và onExpand khi dùng object. Khác với Typography.Paragraph, Text không có style rộng 100%, nghĩa là chiều rộng sẽ bị cố định ở lần rút gọn đầu tiên. Nếu muốn rút gọn responsive, hãy đặt chiều rộng thủ công | boolean \\| [Omit&lt;ellipsis, 'expandable' \\| 'rows' \\| 'onExpand'>](#ellipsis) | false | × |\n| italic | Style chữ nghiêng | boolean | false | × |\n| keyboard | Style phím bàn phím | boolean | false | × |\n| mark | Style đánh dấu | boolean | false | × |\n| strong | Style chữ đậm | boolean | false | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| type | Loại nội dung | `secondary` \\| `success` \\| `warning` \\| `danger` | - | × |\n| underline | Style gạch chân | boolean | false | × |\n| onClick | Đặt handler xử lý sự kiện click | (event) => void | - | × |\n\n### Typography.Title\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| actions | Cấu hình thanh thao tác | [actions](#actions) | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| code | Kiểu chữ code | boolean | false | × |\n| copyable | Có cho phép sao chép hay không, tuỳ chỉnh bằng cách truyền object | boolean \\| [copyable](#copyable) | false | × |\n| delete | Style gạch ngang (đã xoá) | boolean | false | × |\n| disabled | Nội dung bị vô hiệu hoá | boolean | false | × |\n| editable | Có cho phép chỉnh sửa hay không. Có thể điều khiển trạng thái chỉnh sửa khi truyền object | boolean \\| [editable](#editable) | false | × |\n| ellipsis | Hiển thị dấu ba chấm khi văn bản bị tràn, có thể cấu hình rows và expandable khi dùng object | boolean \\| [ellipsis](#ellipsis) | false | × |\n| italic | Style chữ nghiêng | boolean | false | × |\n| level | Đặt mức độ quan trọng của nội dung. Tương ứng với `h1`, `h2`, `h3`, `h4`, `h5` | number: 1, 2, 3, 4, 5 | 1 | × |\n| mark | Style đánh dấu | boolean | false | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| type | Loại nội dung | `secondary` \\| `success` \\| `warning` \\| `danger` | - | × |\n| underline | Style gạch chân | boolean | false | × |\n| onClick | Đặt handler xử lý sự kiện click | (event) => void | - | × |\n\n### Typography.Paragraph\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| actions | Cấu hình thanh thao tác | [actions](#actions) | - | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| code | Kiểu chữ code | boolean | false | × |\n| copyable | Có cho phép sao chép hay không, tuỳ chỉnh bằng cách truyền object | boolean \\| [copyable](#copyable) | false | × |\n| delete | Style gạch ngang (đã xoá) | boolean | false | × |\n| disabled | Nội dung bị vô hiệu hoá | boolean | false | × |\n| editable | Có cho phép chỉnh sửa hay không. Có thể điều khiển trạng thái chỉnh sửa khi truyền object | boolean \\| [editable](#editable) | false | × |\n| ellipsis | Hiển thị dấu ba chấm khi văn bản bị tràn, có thể cấu hình rows và expandable khi dùng object | boolean \\| [ellipsis](#ellipsis) | false | × |\n| italic | Style chữ nghiêng | boolean | false | × |\n| mark | Style đánh dấu | boolean | false | × |\n| strong | Style chữ đậm | boolean | false | × |\n| styles | Tuỳ chỉnh inline style cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| type | Loại nội dung | `secondary` \\| `success` \\| `warning` \\| `danger` | - | × |\n| underline | Style gạch chân | boolean | false | × |\n| onClick | Đặt handler xử lý sự kiện click | (event) => void | - | × |\n\n### actions\n\n    {\n      placement: 'start' | 'end',\n    }\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| placement | Đặt vị trí thanh thao tác so với văn bản | `start` \\| `end` | `end` |\n\n### copyable\n\n    {\n      text: string | (() => string | Promise<string>),\n      onCopy: function(event),\n      icon: ReactNode,\n      tooltips: false | [ReactNode, ReactNode],\n      format: 'text/plain' | 'text/html',\n      tabIndex: number,\n    }\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| format | Mime Type của văn bản | 'text/plain' \\| 'text/html' | - |\n| icon | Icon sao chép tuỳ chỉnh: \\[copyIcon, copiedIcon] | \\[ReactNode, ReactNode] | - |\n| tabIndex | Đặt tabIndex của nút sao chép | number | 0 |\n| text | Văn bản cần sao chép | string | - |\n| tooltips | Văn bản tooltip tuỳ chỉnh, ẩn khi là false | \\[ReactNode, ReactNode] | \\[`Copy`, `Copied`] |\n| onCopy | Được gọi khi đã sao chép văn bản | function | - |\n\n### editable\n\n    {\n      icon: ReactNode,\n      tooltip: ReactNode,\n      editing: boolean,\n      maxLength: number,\n      autoSize: boolean | { minRows: number, maxRows: number },\n      text: string,\n      onChange: function(string),\n      onCancel: function,\n      onStart: function,\n      onEnd: function,\n      triggerType: ('icon' | 'text')[],\n      enterIcon: ReactNode,\n      tabIndex: number,\n    }\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| autoSize | Thuộc tính `autoSize` của textarea | boolean \\| { minRows: number, maxRows: number } | - |\n| editing | Có đang ở trạng thái chỉnh sửa hay không | boolean | false |\n| enterIcon | Icon \"enter\" tuỳ chỉnh trong ô chỉnh sửa (truyền `null` để bỏ icon) | ReactNode | `<EnterOutlined />` |\n| icon | Icon chỉnh sửa tuỳ chỉnh | ReactNode | &lt;EditOutlined /> |\n| maxLength | Thuộc tính `maxLength` của textarea | number | - |\n| tabIndex | Đặt tabIndex của nút chỉnh sửa | number | 0 |\n| text | Văn bản chỉnh sửa, chỉ định nội dung chỉnh sửa thay vì dùng children ngầm định | string | - |\n| tooltip | Văn bản tooltip tuỳ chỉnh, ẩn khi là false | ReactNode | `Edit` |\n| triggerType | Cách kích hoạt chế độ chỉnh sửa - icon, text hoặc cả hai (không chỉ định icon làm trigger thì icon sẽ bị ẩn) | Array&lt;`icon`\\|`text`> | \\[`icon`] |\n| onCancel | Được gọi khi nhấn ESC để thoát trạng thái chỉnh sửa | function | - |\n| onChange | Được gọi khi hoàn tất chỉnh sửa | function(value: string) | - |\n| onEnd | Được gọi khi nhấn ENTER để thoát trạng thái chỉnh sửa | function | - |\n| onStart | Được gọi khi vào trạng thái chỉnh sửa | function | - |\n\n### ellipsis\n\n" : "## API\n\n### Typography.Text\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| actions | Configure the operation bar | [actions](#actions) | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| code | Code style | boolean | false | × |\n| copyable | Whether to be copyable, customize it via setting an object | boolean \\| [copyable](#copyable) | false | × |\n| delete | Deleted line style | boolean | false | × |\n| disabled | Disabled content | boolean | false | × |\n| editable | If editable. Can control edit state when is object | boolean \\| [editable](#editable) | false | × |\n| ellipsis | Display ellipsis when text overflows, can't configure expandable, rows and onExpand by using object. Diff with Typography.Paragraph, Text do not have 100% width style which means it will fix width on the first ellipsis. If you want to have responsive ellipsis, please set width manually | boolean \\| [Omit&lt;ellipsis, 'expandable' \\| 'rows' \\| 'onExpand'>](#ellipsis) | false | × |\n| italic | Italic style | boolean | false | × |\n| keyboard | Keyboard style | boolean | false | × |\n| mark | Marked style | boolean | false | × |\n| strong | Bold style | boolean | false | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| type | Content type | `secondary` \\| `success` \\| `warning` \\| `danger` | - | × |\n| underline | Underlined style | boolean | false | × |\n| onClick | Set the handler to handle click event | (event) => void | - | × |\n\n### Typography.Title\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| actions | Configure the operation bar | [actions](#actions) | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| code | Code style | boolean | false | × |\n| copyable | Whether to be copyable, customize it via setting an object | boolean \\| [copyable](#copyable) | false | × |\n| delete | Deleted line style | boolean | false | × |\n| disabled | Disabled content | boolean | false | × |\n| editable | If editable. Can control edit state when is object | boolean \\| [editable](#editable) | false | × |\n| ellipsis | Display ellipsis when text overflows, can configure rows and expandable by using object | boolean \\| [ellipsis](#ellipsis) | false | × |\n| italic | Italic style | boolean | false | × |\n| level | Set content importance. Match with `h1`, `h2`, `h3`, `h4`, `h5` | number: 1, 2, 3, 4, 5 | 1 | × |\n| mark | Marked style | boolean | false | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| type | Content type | `secondary` \\| `success` \\| `warning` \\| `danger` | - | × |\n| underline | Underlined style | boolean | false | × |\n| onClick | Set the handler to handle click event | (event) => void | - | × |\n\n### Typography.Paragraph\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| actions | Configure the operation bar | [actions](#actions) | - | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| code | Code style | boolean | false | × |\n| copyable | Whether to be copyable, customize it via setting an object | boolean \\| [copyable](#copyable) | false | × |\n| delete | Deleted line style | boolean | false | × |\n| disabled | Disabled content | boolean | false | × |\n| editable | If editable. Can control edit state when is object | boolean \\| [editable](#editable) | false | × |\n| ellipsis | Display ellipsis when text overflows, can configure rows and expandable by using object | boolean \\| [ellipsis](#ellipsis) | false | × |\n| italic | Italic style | boolean | false | × |\n| mark | Marked style | boolean | false | × |\n| strong | Bold style | boolean | false | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| type | Content type | `secondary` \\| `success` \\| `warning` \\| `danger` | - | × |\n| underline | Underlined style | boolean | false | × |\n| onClick | Set the handler to handle click event | (event) => void | - | × |\n\n### actions\n\n    {\n      placement: 'start' | 'end',\n    }\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| placement | Set the operation bar placement relative to the text | `start` \\| `end` | `end` |\n\n### copyable\n\n    {\n      text: string | (() => string | Promise<string>),\n      onCopy: function(event),\n      icon: ReactNode,\n      tooltips: false | [ReactNode, ReactNode],\n      format: 'text/plain' | 'text/html',\n      tabIndex: number,\n    }\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| format | The Mime Type of the text | 'text/plain' \\| 'text/html' | - |\n| icon | Custom copy icon: \\[copyIcon, copiedIcon] | \\[ReactNode, ReactNode] | - |\n| tabIndex | Set tabIndex of the copy button | number | 0 |\n| text | The text to copy | string | - |\n| tooltips | Custom tooltip text, hide when it is false | \\[ReactNode, ReactNode] | \\[`Copy`, `Copied`] |\n| onCopy | Called when copied text | function | - |\n\n### editable\n\n    {\n      icon: ReactNode,\n      tooltip: ReactNode,\n      editing: boolean,\n      maxLength: number,\n      autoSize: boolean | { minRows: number, maxRows: number },\n      text: string,\n      onChange: function(string),\n      onCancel: function,\n      onStart: function,\n      onEnd: function,\n      triggerType: ('icon' | 'text')[],\n      enterIcon: ReactNode,\n      tabIndex: number,\n    }\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| autoSize | `autoSize` attribute of textarea | boolean \\| { minRows: number, maxRows: number } | - |\n| editing | Whether to be editable | boolean | false |\n| enterIcon | Custom \"enter\" icon in the edit field (passing `null` removes the icon) | ReactNode | `<EnterOutlined />` |\n| icon | Custom editable icon | ReactNode | &lt;EditOutlined /> |\n| maxLength | `maxLength` attribute of textarea | number | - |\n| tabIndex | Set tabIndex of the edit button | number | 0 |\n| text | Edit text, specify the editing content instead of using the children implicitly | string | - |\n| tooltip | Custom tooltip text, hide when it is false | ReactNode | `Edit` |\n| triggerType | Edit mode trigger - icon, text or both (not specifying icon as trigger hides it) | Array&lt;`icon`\\|`text`> | \\[`icon`] |\n| onCancel | Called when type ESC to exit editable state | function | - |\n| onChange | Called when editing is completed | function(value: string) | - |\n| onEnd | Called when type ENTER to exit editable state | function | - |\n| onStart | Called when enter editable state | function | - |\n\n### ellipsis\n\n", "```tsx\ninterface EllipsisConfig {\n  rows: number;\n  expandable: boolean | 'collapsible';\n  suffix: string;\n  symbol: ReactNode | ((expanded: boolean) => ReactNode);\n  tooltip: ReactNode | TooltipProps;\n  defaultExpanded: boolean;\n  expanded: boolean;\n  onExpand: (event: MouseEvent, info: { expanded: boolean }) => void;\n  onEllipsis: (ellipsis: boolean) => void;\n}\n```", vi ? "\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| defaultExpanded | Mặc định mở rộng hoặc thu gọn | boolean |  |\n| expandable | Có cho phép mở rộng hay không | boolean \\| 'collapsible' | - |\n| expanded | Mở rộng hoặc thu gọn | boolean |  |\n| rows | Số dòng tối đa của nội dung | number | - |\n| suffix | Suffix của nội dung rút gọn | string | - |\n| symbol | Mô tả tuỳ chỉnh cho phần rút gọn | ReactNode \\| ((expanded: boolean) => ReactNode) | `Expand` `Collapse` |\n| tooltip | Hiển thị tooltip khi rút gọn | ReactNode \\| TooltipProps | - |\n| onEllipsis | Được gọi khi vào hoặc rời trạng thái rút gọn | function(ellipsis) | - |\n| onExpand | Được gọi khi mở rộng nội dung | function(event, { expanded: boolean }) | - |\n\n## Semantic DOM" : "\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| defaultExpanded | Default expand or collapse | boolean |  |\n| expandable | Whether to be expandable | boolean \\| 'collapsible' | - |\n| expanded | Expand or Collapse | boolean |  |\n| rows | Max rows of content | number | - |\n| suffix | Suffix of ellipsis content | string | - |\n| symbol | Custom description of ellipsis | ReactNode \\| ((expanded: boolean) => ReactNode) | `Expand` `Collapse` |\n| tooltip | Show tooltip when ellipsis | ReactNode \\| TooltipProps | - |\n| onEllipsis | Called when enter or leave ellipsis state | function(ellipsis) | - |\n| onExpand | Called when expand content | function(event, { expanded: boolean }) | - |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo10 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Typography" /></div></DocUnstyled>
    </>
  )
}

const meta = {
  title: "Components/General/Typography",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Viết văn bản cơ bản, gồm tiêu đề, nội dung chính, danh sách, v.v." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Basic */
export const Basic: Story = {
  name: "Basic",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị tài liệu mẫu." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Title Component */
export const TitleComponent: Story = {
  name: "Title Component",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Hiển thị tiêu đề ở các cấp khác nhau." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Text and Link Component */
export const TextAndLinkComponent: Story = {
  name: "Text and Link Component",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Cung cấp nhiều kiểu văn bản và một liên kết." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Editable */
export const Editable: Story = {
  name: "Editable",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Cho phép chỉnh sửa Typography." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Copyable */
export const Copyable: Story = {
  name: "Copyable",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Cho phép sao chép Typography với các tuỳ chọn cấu hình liên quan." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Ellipsis */
export const Ellipsis: Story = {
  name: "Ellipsis",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Hỗ trợ rút gọn nhiều dòng. Bạn có thể dùng `tooltip` để cấu hình tooltip cho phần rút gọn. Nên dùng thuộc tính `expandable` khi có nhiều nội dung." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Controlled ellipsis expand/collapse */
export const ControlledEllipsisExpandCollapse: Story = {
  name: "Controlled ellipsis expand/collapse",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Rút gọn văn bản nhiều dòng theo chế độ controlled." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Ellipsis from middle */
export const EllipsisFromMiddle: Story = {
  name: "Ellipsis from middle",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể rút gọn nội dung từ giữa bằng cách tuỳ chỉnh `ellipsis={{ suffix: ... }}`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** suffix */
export const Suffix: Story = {
  name: "suffix",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Thêm hỗ trợ suffix cho phần rút gọn." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Table */
export const Table: Story = {
  name: "Table",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Cung cấp style mặc định cho phần tử `<table>` gốc trong Typography, phù hợp để hiển thị nội dung dạng bảng trong tài liệu (như bảng giá, bảng so sánh, v.v.) mà không cần dùng component Table đầy đủ." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}
