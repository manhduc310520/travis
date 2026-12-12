// Docs page and examples: tree-select. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/multiple"
import Demo1Source from "./demo/multiple.tsx?raw"
import Demo2 from "./demo/treeData"
import Demo2Source from "./demo/treeData.tsx?raw"
import Demo3 from "./demo/checkable"
import Demo3Source from "./demo/checkable.tsx?raw"
import Demo4 from "./demo/async"
import Demo4Source from "./demo/async.tsx?raw"
import Demo5 from "./demo/treeLine"
import Demo5Source from "./demo/treeLine.tsx?raw"
import Demo6 from "./demo/placement"
import Demo6Source from "./demo/placement.tsx?raw"
import Demo7 from "./demo/variant"
import Demo7Source from "./demo/variant.tsx?raw"
import Demo8 from "./demo/status"
import Demo8Source from "./demo/status.tsx?raw"
import Demo9 from "./demo/maxCount"
import Demo9Source from "./demo/maxCount.tsx?raw"
import Demo10 from "./demo/suffix"
import Demo10Source from "./demo/suffix.tsx?raw"
import Demo11 from "./demo/style-class"
import Demo11Source from "./demo/style-class.tsx?raw"
import Demo12 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Điều khiển chọn dạng cây." : "Tree selection control."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\n`TreeSelect` tương tự `Select`, nhưng các giá trị được cung cấp theo cấu trúc dạng cây. Mọi dữ liệu có các mục được định nghĩa theo phân cấp đều phù hợp để dùng control này. Ví dụ như sơ đồ tổ chức của công ty, cấu trúc thư mục, v.v.\n\n## Ví dụ" : "## When To Use\n\n`TreeSelect` is similar to `Select`, but the values are provided in a tree like structure. Any data whose entries are defined in a hierarchical manner is fit to use this control. Examples of such case may include a corporate hierarchy, a directory structure, and so on.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="tree-select-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản nhất." : "The most basic usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-multiple" title="Multiple Selection" of={MultipleSelection} code={Demo1Source}>
        <DocMarkdown>{vi ? "Cách dùng chọn nhiều mục." : "Multiple selection usage."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-treedata" title="Generate from tree data" of={GenerateFromTreeData} code={Demo2Source}>
        <DocMarkdown>{vi ? "Cấu trúc cây có thể được tạo bằng thuộc tính `treeData`. Đây là cách nhanh và đơn giản để cung cấp nội dung cây." : "The tree structure can be populated using `treeData` property. This is a quick and easy way to provide the tree content."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-checkable" title="Checkable" of={Checkable} code={Demo3Source}>
        <DocMarkdown>{vi ? "Chọn nhiều và có checkbox." : "Multiple and checkable."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-async" title="Asynchronous loading" of={AsynchronousLoading} code={Demo4Source}>
        <DocMarkdown>{vi ? "Tải bất đồng bộ các node của cây." : "Asynchronous loading tree node."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-treeline" title="Show Tree Line" of={ShowTreeLine} code={Demo5Source}>
        <DocMarkdown>{vi ? "Dùng `treeLine` để hiển thị đường kẻ." : "Use `treeLine` to show the line style."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-placement" title="Placement" of={Placement} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể chỉ định thủ công vị trí của popup qua `placement`." : "You can manually specify the position of the popup via `placement`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-variant" title="Variants" of={Variants} code={Demo7Source}>
        <DocMarkdown>{vi ? "Các biến thể của TreeSelect, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." : "Variants of TreeSelect, there are four variants: `outlined` `filled` `borderless` and `underlined`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-status" title="Status" of={Status} code={Demo8Source}>
        <DocMarkdown>{vi ? "Thêm trạng thái cho TreeSelect bằng `status`, có thể là `error` hoặc `warning`." : "Add status to TreeSelect with `status`, which could be `error` or `warning`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-maxcount" title="Max Count" of={MaxCount} code={Demo9Source}>
        <DocMarkdown>{vi ? "Bạn có thể đặt prop `maxCount` để kiểm soát số mục tối đa được chọn. Khi vượt quá giới hạn, các tuỳ chọn sẽ bị vô hiệu hoá." : "You can set the `maxCount` prop to control the max number of items can be selected. When the limit is exceeded, the options will become disabled."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-suffix" title="Prefix and Suffix" of={PrefixAndSuffix} code={Demo10Source}>
        <DocMarkdown>{vi ? "Tuỳ biến `prefix` và `suffixIcon`." : "Custom `prefix` and `suffixIcon`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-select-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo11Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong TreeSelect bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of TreeSelect by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{vi ? "## API\n\n### Props của Tree\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| allowClear | Tuỳ biến icon xoá | boolean \\| { clearIcon?: ReactNode } | false | × |\n| classNames | Tuỳ biến class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpen | Trạng thái mở ban đầu của dropdown | boolean | - | × |\n| defaultValue | Đặt (các) treeNode được chọn ban đầu | string \\| string\\[] | - | × |\n| disabled | Có vô hiệu hoá hay không | boolean | false | × |\n| popupMatchSelectWidth | Quyết định menu popup có cùng chiều rộng với ô chọn hay không. Mặc định đặt `min-width` bằng với input. Sẽ bị bỏ qua khi giá trị nhỏ hơn chiều rộng của ô chọn. `false` sẽ tắt virtual scroll | boolean \\| number | true | × |\n| popupRender | Tuỳ biến nội dung dropdown | (originNode: ReactElement) => ReactNode | - | × |\n| fieldNames | Tuỳ biến tên các trường label, value, children của node | object | { label: `label`, value: `value`, children: `children` } | × |\n| getPopupContainer | Đặt container cho menu dropdown. Mặc định tạo một phần tử `div` trong `body`, bạn có thể đổi sang vùng cuộn và định vị tương đối lại. | function(triggerNode) | () => document.body | × |\n| labelInValue | Có nhúng label vào value hay không, chuyển định dạng của value từ `string` sang {value: string, label: ReactNode, halfChecked: boolean (Danh sách tuỳ chọn có đang ở trạng thái chọn một nửa và không hiển thị trong values hay không)} | boolean | false | × |\n| listHeight | Cấu hình chiều cao popup | number | 256 | × |\n| loadData | Tải dữ liệu bất đồng bộ. Sẽ không tải khi đang lọc. Xem FAQ để biết thêm | function(node) | - | × |\n| maxCount | Số mục tối đa có thể chọn. Chỉ có hiệu lực khi `multiple=true`. Nếu dùng (`showCheckedStrategy = 'SHOW_ALL'` và `treeCheckStrictly` bị tắt) hoặc `showCheckedStrategy = 'SHOW_PARENT'`, `maxCount` sẽ không có hiệu lực. | number | - | × |\n| maxTagCount | Số tag tối đa được hiển thị. `responsive` sẽ tốn hiệu năng render | number \\| `responsive` | - | × |\n| maxTagPlaceholder | Placeholder cho các tag không được hiển thị | ReactNode \\| function(omittedValues) | - | × |\n| maxTagTextLength | Độ dài tối đa của chữ trong tag được hiển thị | number | - | × |\n| multiple | Có hỗ trợ chọn nhiều hay không, sẽ là `true` khi bật `treeCheckable` | boolean | false | × |\n| notFoundContent | Chỉ định nội dung hiển thị khi không có kết quả khớp | ReactNode | `No data` | × |\n| open | Trạng thái mở của dropdown (controlled) | boolean | - | × |\n| placeholder | Placeholder của ô chọn | string | - | × |\n| placement | Vị trí hộp chọn bật ra | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | × |\n| prefix | Tiền tố tuỳ biến | ReactNode | - | × |\n| showCheckedStrategy | Cách hiển thị mục đã chọn trong hộp khi đặt `treeCheckable`. **Mặc định:** chỉ hiển thị các node con. **`TreeSelect.SHOW_ALL`:** hiển thị tất cả treeNode đã chọn (bao gồm cả treeNode cha). **`TreeSelect.SHOW_PARENT`:** hiển thị các treeNode đã chọn (chỉ hiển thị treeNode cha) | `TreeSelect.SHOW_ALL` \\| `TreeSelect.SHOW_PARENT` \\| `TreeSelect.SHOW_CHILD` | `TreeSelect.SHOW_CHILD` | × |\n| showSearch | Có hỗ trợ tìm kiếm hay không | boolean \\| [Object](#showsearch) | single: false \\| multiple: true | × |\n| size | Đặt kích thước của ô chọn | `large` \\| `medium` \\| `small` | - | × |\n| status | Đặt trạng thái xác thực | 'error' \\| 'warning' | - | × |\n| styles | Tuỳ biến style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffixIcon | Icon hậu tố tuỳ biến | ReactNode | `<DownOutlined />` | × |\n| switcherIcon | Tuỳ biến icon thu gọn/mở rộng của node cây | ReactNode \\| ((props: AntTreeNodeProps) => ReactNode) | - | ✓ |\n| tagRender | Tuỳ biến render tag khi `multiple` | (props) => ReactNode | - | × |\n| treeCheckable | Có hiển thị checkbox trên các treeNode hay không | boolean | false | × |\n| treeCheckStrictly | Có check node một cách chính xác hay không (ở chế độ `checkable`), nghĩa là node cha và node con không liên kết với nhau, và sẽ khiến `labelInValue` là true | boolean | false | × |\n| treeData | Dữ liệu của các treeNode, không cần dựng thủ công nếu đã đặt thuộc tính này (đảm bảo mỗi value là duy nhất) | array&lt;{ value, title, children, \\[disabled, disableCheckbox, selectable, checkable] }> | \\[] | × |\n| treeDataSimpleMode | Bật chế độ đơn giản của treeData. Đổi schema của `treeData` thành: \\[{id:1, pId:0, value:'1', title:\"test1\",...},...] trong đó pId là id của node cha. Có thể thay các key `id` và `pId` mặc định bằng cách truyền một object vào `treeDataSimpleMode` | boolean \\| object&lt;{ id: string, pId: string, rootPId: string }> | false | × |\n| treeDefaultExpandAll | Có mở rộng tất cả treeNode theo mặc định hay không | boolean | false | × |\n| treeDefaultExpandedKeys | Các treeNode được mở rộng mặc định | string\\[] | - | × |\n| treeExpandAction | Logic mở tiêu đề cây khi bấm, tuỳ chọn: false \\| `click` \\| `doubleClick` | string \\| boolean | false | × |\n| treeExpandedKeys | Đặt các key được mở rộng | string\\[] | - | × |\n| treeIcon | Hiển thị icon trước tiêu đề của TreeNode. Không có style mặc định; bạn phải tự đặt style cho nó nếu đặt là `true` | boolean | false | × |\n| treeLine | Hiển thị đường kẻ. Tham khảo Tree - showLine | boolean \\| object | false | × |\n| treeLoadedKeys | (Controlled) Đặt các node cây đã được tải, chỉ dùng cùng `loadData` | string[] | [] | × |\n| treeNodeLabelProp | Sẽ được render làm nội dung của ô chọn | string | `title` | × |\n| treeTitleRender | Tuỳ biến render tiêu đề node cây | (nodeData) => ReactNode | - | × |\n| value | Đặt (các) treeNode đang được chọn | string \\| string\\[] | - | × |\n| variant | Biến thể của ô chọn | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| virtual | Tắt virtual scroll khi đặt là false | boolean | true | × |\n| onChange | Hàm callback, được chạy khi treeNode được chọn hoặc giá trị nhập thay đổi | function(value, label, extra) | - | × |\n| onClear | Được gọi khi xoá | () => void | - | × |\n| onOpenChange | Được gọi khi dropdown mở | (open: boolean) => void | - | × |\n| onPopupScroll | Được gọi khi dropdown cuộn | (event: UIEvent) => void | - | × |\n| onSelect | Hàm callback, được chạy khi bạn chọn một treeNode | function(value, node, extra) | - | × |\n| onTreeExpand | Hàm callback, được chạy khi treeNode được mở rộng | function(expandedKeys) | - | × |\n\n### showSearch\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| autoClearSearchValue | Có tự động xoá giá trị ô tìm kiếm khi chọn/bỏ chọn ở chế độ chọn nhiều hay không | boolean | true |\n| filterTreeNode | Có lọc treeNode theo giá trị nhập hay không. Mặc định dùng giá trị của `treeNodeFilterProp` để lọc | boolean \\| function(inputValue: string, treeNode: TreeNode) (should return boolean) | function |\n| searchValue | Dùng cùng `onSearch` để kiểm soát giá trị tìm kiếm | string | - |\n| treeNodeFilterProp | Sẽ được dùng để lọc nếu `filterTreeNode` trả về true | string | `value` |\n| onSearch | Hàm callback, được chạy khi ô tìm kiếm thay đổi | function(value: string) | - |\n\n### Phương thức của Tree\n\n| Tên | Mô tả |\n| ------- | ------------ |\n| blur() | Bỏ focus |\n| focus() | Đặt focus |\n\n### Props của TreeNode\n\n> Chúng tôi khuyên bạn dùng `treeData` thay vì `TreeNode` để tránh phải dựng thủ công.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| checkable | Khi Tree có checkbox, đặt TreeNode có hiển thị Checkbox hay không | boolean | - |\n| disableCheckbox | Vô hiệu hoá checkbox của treeNode | boolean | false |\n| disabled | Có vô hiệu hoá hay không | boolean | false |\n| isLeaf | Có phải node lá hay không | boolean | false |\n| key | Thuộc tính bắt buộc (trừ khi dùng `treeDataSimpleMode`), phải là duy nhất trong cây | string | - |\n| selectable | Có thể chọn được hay không | boolean | true |\n| title | Nội dung hiển thị trên treeNode | ReactNode | `---` |\n| value | Mặc định được xem là `treeNodeFilterProp`, phải là duy nhất trong cây | string | - |\n\n## Semantic DOM" : "## API\n\n### Tree props\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| allowClear | Customize clear icon | boolean \\| { clearIcon?: ReactNode } | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultOpen | Initial open state of dropdown | boolean | - | × |\n| defaultValue | To set the initial selected treeNode(s) | string \\| string\\[] | - | × |\n| disabled | Disabled or not | boolean | false | × |\n| popupMatchSelectWidth | Determine whether the popup menu and the select input are the same width. Default set `min-width` same as input. Will ignore when value less than select width. `false` will disable virtual scroll | boolean \\| number | true | × |\n| popupRender | Customize dropdown content | (originNode: ReactElement) => ReactNode | - | × |\n| fieldNames | Customize node label, value, children field name | object | { label: `label`, value: `value`, children: `children` } | × |\n| getPopupContainer | To set the container of the dropdown menu. The default is to create a `div` element in `body`, you can reset it to the scrolling area and make a relative reposition. | function(triggerNode) | () => document.body | × |\n| labelInValue | Whether to embed label in value, turn the format of value from `string` to {value: string, label: ReactNode, halfChecked: boolean (Is the option list in a semi selected state and not displayed in the values)} | boolean | false | × |\n| listHeight | Config popup height | number | 256 | × |\n| loadData | Load data asynchronously. Will not load when filtering. Check FAQ for more info | function(node) | - | × |\n| maxCount | The maximum number of items that can be selected. Only takes effect when `multiple=true`. If (`showCheckedStrategy = 'SHOW_ALL'` and `treeCheckStrictly` is disabled) or `showCheckedStrategy = 'SHOW_PARENT'` is used, `maxCount` will not take effect. | number | - | × |\n| maxTagCount | Max tag count to show. `responsive` will cost render performance | number \\| `responsive` | - | × |\n| maxTagPlaceholder | Placeholder for not showing tags | ReactNode \\| function(omittedValues) | - | × |\n| maxTagTextLength | Max tag text length to show | number | - | × |\n| multiple | Support multiple or not, will be `true` when enable `treeCheckable` | boolean | false | × |\n| notFoundContent | Specify content to show when no result matches | ReactNode | `No data` | × |\n| open | Controlled open state of dropdown | boolean | - | × |\n| placeholder | Placeholder of the select input | string | - | × |\n| placement | The position where the selection box pops up | `bottomLeft` `bottomRight` `topLeft` `topRight` | bottomLeft | × |\n| prefix | The custom prefix | ReactNode | - | × |\n| showCheckedStrategy | The way show selected item in box when `treeCheckable` set. **Default:** just show child nodes. **`TreeSelect.SHOW_ALL`:** show all checked treeNodes (include parent treeNode). **`TreeSelect.SHOW_PARENT`:** show checked treeNodes (just show parent treeNode) | `TreeSelect.SHOW_ALL` \\| `TreeSelect.SHOW_PARENT` \\| `TreeSelect.SHOW_CHILD` | `TreeSelect.SHOW_CHILD` | × |\n| showSearch | Support search or not | boolean \\| [Object](#showsearch) | single: false \\| multiple: true | × |\n| size | To set the size of the select input | `large` \\| `medium` \\| `small` | - | × |\n| status | Set validation status | 'error' \\| 'warning' | - | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| suffixIcon | The custom suffix icon | ReactNode | `<DownOutlined />` | × |\n| switcherIcon | Customize collapse/expand icon of tree node | ReactNode \\| ((props: AntTreeNodeProps) => ReactNode) | - | ✓ |\n| tagRender | Customize tag render when `multiple` | (props) => ReactNode | - | × |\n| treeCheckable | Whether to show checkbox on the treeNodes | boolean | false | × |\n| treeCheckStrictly | Whether to check nodes precisely (in the `checkable` mode), means parent and child nodes are not associated, and it will make `labelInValue` be true | boolean | false | × |\n| treeData | Data of the treeNodes, manual construction work is no longer needed if this property has been set(ensure the Uniqueness of each value) | array&lt;{ value, title, children, \\[disabled, disableCheckbox, selectable, checkable] }> | \\[] | × |\n| treeDataSimpleMode | Enable simple mode of treeData. Changes the `treeData` schema to: \\[{id:1, pId:0, value:'1', title:\"test1\",...},...] where pId is parent node's id). It is possible to replace the default `id` and `pId` keys by providing object to `treeDataSimpleMode` | boolean \\| object&lt;{ id: string, pId: string, rootPId: string }> | false | × |\n| treeDefaultExpandAll | Whether to expand all treeNodes by default | boolean | false | × |\n| treeDefaultExpandedKeys | Default expanded treeNodes | string\\[] | - | × |\n| treeExpandAction | Tree title open logic when click, optional: false \\| `click` \\| `doubleClick` | string \\| boolean | false | × |\n| treeExpandedKeys | Set expanded keys | string\\[] | - | × |\n| treeIcon | Shows the icon before a TreeNode's title. There is no default style; you must set a custom style for it if set to `true` | boolean | false | × |\n| treeLine | Show the line. Ref Tree - showLine | boolean \\| object | false | × |\n| treeLoadedKeys | (Controlled) Set loaded tree nodes, work with `loadData` only | string[] | [] | × |\n| treeNodeLabelProp | Will render as content of select | string | `title` | × |\n| treeTitleRender | Customize tree node title render | (nodeData) => ReactNode | - | × |\n| value | To set the current selected treeNode(s) | string \\| string\\[] | - | × |\n| variant | Variants of selector | `outlined` \\| `borderless` \\| `filled` \\| `underlined` | `outlined` | ✓ |\n| virtual | Disable virtual scroll when set to false | boolean | true | × |\n| onChange | A callback function, can be executed when selected treeNodes or input value change | function(value, label, extra) | - | × |\n| onClear | Called when clear | () => void | - | × |\n| onOpenChange | Called when dropdown open | (open: boolean) => void | - | × |\n| onPopupScroll | Called when dropdown scrolls | (event: UIEvent) => void | - | × |\n| onSelect | A callback function, can be executed when you select a treeNode | function(value, node, extra) | - | × |\n| onTreeExpand | A callback function, can be executed when treeNode expanded | function(expandedKeys) | - | × |\n\n### showSearch\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| autoClearSearchValue | If auto clear search input value when multiple select is selected/deselected | boolean | true |\n| filterTreeNode | Whether to filter treeNodes by input value. The value of `treeNodeFilterProp` is used for filtering by default | boolean \\| function(inputValue: string, treeNode: TreeNode) (should return boolean) | function |\n| searchValue | Work with `onSearch` to make search value controlled | string | - |\n| treeNodeFilterProp | Will be used for filtering if `filterTreeNode` returns true | string | `value` |\n| onSearch | A callback function, can be executed when the search input changes | function(value: string) | - |\n\n### Tree Methods\n\n| Name | Description |\n| ------- | ------------ |\n| blur() | Remove focus |\n| focus() | Get focus |\n\n### TreeNode props\n\n> We recommend you to use `treeData` rather than `TreeNode`, to avoid the trouble of manual construction.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| checkable | When Tree is checkable, set TreeNode display Checkbox or not | boolean | - |\n| disableCheckbox | Disables the checkbox of the treeNode | boolean | false |\n| disabled | Disabled or not | boolean | false |\n| isLeaf | Leaf node or not | boolean | false |\n| key | Required property (unless using `treeDataSimpleMode`), should be unique in the tree | string | - |\n| selectable | Whether can be selected | boolean | true |\n| title | Content showed on the treeNodes | ReactNode | `---` |\n| value | Will be treated as `treeNodeFilterProp` by default, should be unique in the tree | string | - |\n\n## Semantic DOM"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo12 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="TreeSelect" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Làm sao lấy node cha trong onChange?\n\nChúng tôi không cung cấp sẵn vì lý do hiệu năng.\n\n### Vì sao đôi khi tuỳ biến Option lại làm hỏng cuộn?\n\nBạn có thể tham khảo Select FAQ.\n\n### Vì sao `loadData` không được kích hoạt khi tìm kiếm?\n\nỞ phiên bản trước, `loadData` sẽ được kích hoạt khi tìm kiếm. Nhưng chúng tôi nhận được phản hồi rằng việc này làm nghẽn mạng khi đang nhập. Vì vậy chúng tôi đổi thành không kích hoạt `loadData` khi tìm kiếm. Tuy nhiên bạn vẫn có thể xử lý logic bất đồng bộ qua `filterTreeNode`:\n\n" : "## FAQ\n\n### How to get parent node in onChange?\n\nWe don't provide this since performance consideration.\n\n### Why sometimes customize Option cause scroll break?\n\nYou can ref Select FAQ.\n\n### Why `loadData` not trigger when searching?\n\nIn earlier version, `loadData` will be triggered when searching. But we got feedback that it will block network when inputting. So we change it to not trigger `loadData` when searching. But you can still handle async logic by `filterTreeNode`:\n\n", "```tsx\n<TreeSelect\n  filterTreeNode={(input, treeNode) => {\n    const match = YOUR_LOGIC_HERE;\n\n    if (match && !treeNode.isLeaf && !treeNode.children) {\n      // Do some loading logic\n    }\n\n    return match;\n  }}\n/>\n```", vi ? "\n\n### Vì sao popup không cuộn ngang được?\n\nChỉ cần tắt virtual scrolling, vì khi bật virtual scrolling thì không thể đo chính xác `scrollWidth` của danh sách đầy đủ." : "\n\n### Why can't popup scroll horizontally?\n\nJust turn off virtual scrolling, because the `scrollWidth` of the complete list cannot be accurately measured when virtual scrolling is turned on."].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/TreeSelect",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Điều khiển chọn dạng cây." } },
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
      description: { story: "Cách dùng cơ bản nhất." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Multiple Selection */
export const MultipleSelection: Story = {
  name: "Multiple Selection",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Cách dùng chọn nhiều mục." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Generate from tree data */
export const GenerateFromTreeData: Story = {
  name: "Generate from tree data",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Cấu trúc cây có thể được tạo bằng thuộc tính `treeData`. Đây là cách nhanh và đơn giản để cung cấp nội dung cây." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Checkable */
export const Checkable: Story = {
  name: "Checkable",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Chọn nhiều và có checkbox." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Asynchronous loading */
export const AsynchronousLoading: Story = {
  name: "Asynchronous loading",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Tải bất đồng bộ các node của cây." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Show Tree Line */
export const ShowTreeLine: Story = {
  name: "Show Tree Line",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Dùng `treeLine` để hiển thị đường kẻ." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Placement */
export const Placement: Story = {
  name: "Placement",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể chỉ định thủ công vị trí của popup qua `placement`." },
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
      description: { story: "Các biến thể của TreeSelect, có bốn biến thể: `outlined` `filled` `borderless` và `underlined`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Status */
export const Status: Story = {
  name: "Status",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Thêm trạng thái cho TreeSelect bằng `status`, có thể là `error` hoặc `warning`." },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Max Count */
export const MaxCount: Story = {
  name: "Max Count",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể đặt prop `maxCount` để kiểm soát số mục tối đa được chọn. Khi vượt quá giới hạn, các tuỳ chọn sẽ bị vô hiệu hoá." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Prefix and Suffix */
export const PrefixAndSuffix: Story = {
  name: "Prefix and Suffix",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ biến `prefix` và `suffixIcon`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong TreeSelect bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}
