// Docs page and examples: tree. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/basic-controlled"
import Demo1Source from "./demo/basic-controlled.tsx?raw"
import Demo2 from "./demo/draggable"
import Demo2Source from "./demo/draggable.tsx?raw"
import Demo3 from "./demo/dynamic"
import Demo3Source from "./demo/dynamic.tsx?raw"
import Demo4 from "./demo/search"
import Demo4Source from "./demo/search.tsx?raw"
import Demo5 from "./demo/line"
import Demo5Source from "./demo/line.tsx?raw"
import Demo6 from "./demo/customized-icon"
import Demo6Source from "./demo/customized-icon.tsx?raw"
import Demo7 from "./demo/directory"
import Demo7Source from "./demo/directory.tsx?raw"
import Demo8 from "./demo/switcher-icon"
import Demo8Source from "./demo/switcher-icon.tsx?raw"
import Demo9 from "./demo/virtual-scroll"
import Demo9Source from "./demo/virtual-scroll.tsx?raw"
import Demo10 from "./demo/scroll-to"
import Demo10Source from "./demo/scroll-to.tsx?raw"
import Demo11 from "./demo/block-node"
import Demo11Source from "./demo/block-node.tsx?raw"
import Demo12 from "./demo/style-class"
import Demo12Source from "./demo/style-class.tsx?raw"
import Demo13 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Danh sách cấu trúc nhiều cấp." : "Multiple-level structure list."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nHầu như mọi thứ đều có thể được biểu diễn dưới dạng cấu trúc cây. Ví dụ như thư mục, sơ đồ tổ chức, phân loại sinh học, quốc gia, v.v. Component `Tree` là cách biểu diễn quan hệ phân cấp giữa các thứ đó. Bạn cũng có thể mở rộng, thu gọn và chọn một treeNode trong `Tree`.\n\n## Ví dụ" : "## When To Use\n\nAlmost anything can be represented in a tree structure. Examples include directories, organization hierarchies, biological classifications, countries, etc. The `Tree` component is a way of representing the hierarchical relationship between these things. You can also expand, collapse, and select a treeNode within a `Tree`.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="tree-demo-basic" title="Basic" of={Basic} code={Demo0Source}>
        <DocMarkdown>{vi ? "Cách dùng cơ bản nhất, cho bạn biết cách dùng checkable, selectable, disabled, defaultExpandKeys, v.v." : "The most basic usage, tell you how to use checkable, selectable, disabled, defaultExpandKeys, and etc."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-basic-controlled" title="Controlled Tree" of={ControlledTree} code={Demo1Source}>
        <DocMarkdown>{vi ? "Chế độ controlled giúp các node cha phản ánh trạng thái của node con một cách thông minh hơn." : "Controlled mode lets parent nodes reflect the status of child nodes more intelligently."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-draggable" title="draggable" of={Draggable} code={Demo2Source}>
        <DocMarkdown>{vi ? "Kéo treeNode để chèn vào sau một treeNode khác hoặc chèn vào một TreeNode cha khác." : "Drag treeNode to insert after the other treeNode or insert into the other parent TreeNode."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-dynamic" title="load data asynchronously" of={LoadDataAsynchronously} code={Demo3Source}>
        <DocMarkdown>{vi ? "Tải dữ liệu bất đồng bộ khi nhấn để mở rộng một treeNode." : "To load data asynchronously when click to expand a treeNode."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-search" title="Searchable" of={Searchable} code={Demo4Source}>
        <DocMarkdown>{vi ? "Tree có thể tìm kiếm." : "Searchable Tree."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-line" title="Tree with line" of={TreeWithLine} code={Demo5Source}>
        <DocMarkdown>{vi ? "Tree có đường nối giữa các node, bật bằng `showLine`, tuỳ chỉnh icon định sẵn bằng `switcherIcon`." : "Tree with connected line between nodes, turn on by `showLine`, customize the preset icon by `switcherIcon`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-customized-icon" title="Customize Icon" of={CustomizeIcon} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh icon cho từng node." : "You can customize icons for different nodes."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-directory" title="directory" of={Directory} code={Demo7Source}>
        <DocMarkdown>{vi ? "Tree thư mục có sẵn. `multiple` hỗ trợ chọn bằng `ctrl(Windows)` / `command(Mac)`." : "Built-in directory tree. `multiple` support `ctrl(Windows)` / `command(Mac)` selection."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-switcher-icon" title="Customize collapse/expand icon" of={CustomizeCollapseExpandIcon} code={Demo8Source}>
        <DocMarkdown>{vi ? "Tuỳ chỉnh icon thu gọn/mở rộng của node trong tree" : "customize collapse/expand icon of tree node"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-virtual-scroll" title="Virtual scroll" of={VirtualScroll} code={Demo9Source}>
        <DocMarkdown>{vi ? "Dùng danh sách ảo (virtual list) qua prop `height`." : "Use virtual list through `height` prop."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-scroll-to" title="Scroll to nested node" of={ScrollToNestedNode} code={Demo10Source}>
        <DocMarkdown>{vi ? "Ở chế độ controlled, dùng `Tree.useTree` để lấy đường dẫn node và cập nhật `expandedKeys` trước khi cuộn đến node đích." : "In controlled mode, use `Tree.useTree` to get the node path and update `expandedKeys` before scrolling to the target node."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="tree-demo-block-node" title="Block Node" of={BlockNode} code={Demo11Source}>
      </DemoBox>
      <DemoBox id="tree-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo12Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tree bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Tree by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n### Props của Tree\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| allowDrop | Có cho phép thả vào node hay không | ({ dropNode, dropPosition }) => boolean | - | × |\n| autoExpandParent | Có tự động mở rộng treeNode cha hay không | boolean | false | × |\n| blockNode | Có cho treeNode lấp đầy phần không gian ngang còn lại hay không | boolean | false | × |\n| checkable | Thêm Checkbox phía trước các treeNode | boolean | false | × |\n| checkedKeys | (Controlled) Chỉ định các key của treeNode được chọn (Lưu ý: khi chỉ định key của một treeNode cũng là treeNode cha, tất cả treeNode con của nó sẽ được chọn; ngược lại, khi chỉ định key của một treeNode con, treeNode cha của nó cũng sẽ được chọn. Khi `checkable` và `checkStrictly` là true, object của nó có thuộc tính `checked` và `halfChecked`. Dù treeNode con hay cha được chọn, chúng cũng không ảnh hưởng lẫn nhau | string\\[] \\| {checked: string\\[], halfChecked: string\\[]} | \\[] | × |\n| checkStrictly | Chọn treeNode chính xác; treeNode cha và treeNode con không liên kết với nhau | boolean | false | × |\n| classNames | Tuỳ chỉnh class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultCheckedKeys | Chỉ định các key của treeNode được chọn mặc định | string\\[] | \\[] | × |\n| defaultExpandAll | Có mở rộng tất cả treeNode theo mặc định hay không | boolean | false | × |\n| defaultExpandedKeys | Chỉ định các key của treeNode được mở rộng mặc định | string\\[] | \\[] | × |\n| defaultExpandParent | Có tự động mở rộng treeNode cha khi khởi tạo hay không | boolean | true | × |\n| defaultSelectedKeys | Chỉ định các key của treeNode được chọn mặc định | string\\[] | \\[] | × |\n| disabled | Có vô hiệu hoá tree hay không | boolean | false | × |\n| draggable | Chỉ định Tree hoặc node này có kéo thả được hay không. Dùng `icon: false` để tắt icon tay kéo | boolean \\| ((node: DataNode) => boolean) \\| { icon?: React.ReactNode \\| false, nodeDraggable?: (node: DataNode) => boolean } | false | × |\n| expandedKeys | (Controlled) Chỉ định các key của treeNode được mở rộng | string\\[] | \\[] | × |\n| fieldNames | Tuỳ chỉnh tên trường cho title, key, children của node | object | { title: `title`, key: `key`, children: `children` } | × |\n| filterTreeNode | Định nghĩa hàm để lọc (làm nổi bật) treeNode. Khi hàm trả về `true`, treeNode tương ứng sẽ được làm nổi bật | function(node) | - | × |\n| height | Cấu hình chiều cao cuộn ảo. Khi bật sẽ không hỗ trợ cuộn ngang | number | - | × |\n| icon | Chèn icon tuỳ chỉnh phía trước title. Cần đặt `showIcon` là true | ReactNode \\| (props) => ReactNode | - | × |\n| loadData | Tải dữ liệu bất đồng bộ | function(node) | - | × |\n| loadedKeys | (Controlled) Đặt các node của tree đã được tải. Cần dùng cùng `loadData` | string\\[] | \\[] | × |\n| motion | Cấu hình chuyển động (motion) tuỳ chỉnh cho tree | CSSMotionProps | - | × |\n| multiple | Cho phép chọn nhiều treeNode | boolean | false | × |\n| selectable | Có thể chọn được hay không | boolean | true | × |\n| selectedKeys | (Controlled) Chỉ định các key của treeNode được chọn, chọn nhiều cần đặt `multiple` là true | string\\[] | - | × |\n| showIcon | Kiểm soát việc có hiển thị node `icon` hay không (không có style mặc định) | boolean | false | × |\n| showLine | Hiển thị đường nối | boolean \\| {showLeafIcon: ReactNode \\| ((props: AntTreeNodeProps) => ReactNode)} | false | × |\n| styles | Tuỳ chỉnh style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| switcherIcon | Tuỳ chỉnh icon mở rộng/thu gọn cho các node của tree (không tự xoay ở chế độ `showLine`) | ReactNode \\| ((props: AntTreeNodeProps) => ReactNode) | - | × |\n| switcherLoadingIcon | Tuỳ chỉnh icon đang tải cho các node của tree | ReactNode | - | × |\n| titleRender | Tuỳ chỉnh việc render title của node trong tree | (nodeData) => ReactNode | - | × |\n| treeData | Mảng dữ liệu các treeNode; nếu đặt thì bạn không cần dựng TreeNode con. (key phải là duy nhất trong toàn bộ mảng) | array&lt;{ key, title, children, \\[disabled, selectable] }> | - | × |\n| virtual | Tắt cuộn ảo khi đặt là false | boolean | true | × |\n| onCheck | Hàm callback khi sự kiện onCheck xảy ra | function(checkedKeys, e:{checked: boolean, checkedNodes, node, event, halfCheckedKeys}) | - | × |\n| onDoubleClick | Hàm callback khi người dùng nhấp đúp một treeNode | function(event, node) | - | × |\n| onDragEnd | Hàm callback khi sự kiện onDragEnd xảy ra | function({event, node}) | - | × |\n| onDragEnter | Hàm callback khi sự kiện onDragEnter xảy ra | function({event, node, expandedKeys}) | - | × |\n| onDragLeave | Hàm callback khi sự kiện onDragLeave xảy ra | function({event, node}) | - | × |\n| onDragOver | Hàm callback khi sự kiện onDragOver xảy ra | function({event, node}) | - | × |\n| onDragStart | Hàm callback khi sự kiện onDragStart xảy ra | function({event, node}) | - | × |\n| onDrop | Hàm callback khi sự kiện onDrop xảy ra | function({event, node, dragNode, dragNodesKeys}) | - | × |\n| onExpand | Hàm callback khi một treeNode được mở rộng hoặc thu gọn | function(expandedKeys, {expanded: boolean, node}) | - | × |\n| onLoad | Hàm callback khi một treeNode được tải | function(loadedKeys, {event, node}) | - | × |\n| onRightClick | Hàm callback khi người dùng nhấp chuột phải một treeNode | function({event, node}) | - | × |\n| onSelect | Hàm callback khi người dùng nhấn một treeNode | function(selectedKeys, e:{selected: boolean, selectedNodes, node, event}) | - | × |\n\n### Props của TreeNode\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| checkable | Khi Tree là checkable, đặt TreeNode có hiển thị Checkbox hay không | boolean | - |\n| disableCheckbox | Vô hiệu hoá checkbox của treeNode | boolean | false |\n| disabled | Vô hiệu hoá treeNode | boolean | false |\n| icon | Icon tuỳ chỉnh. Khi bạn truyền vào một component, hàm render của nó sẽ nhận toàn bộ props của TreeNode làm props của component | ReactNode \\| (props) => ReactNode | - |\n| isLeaf | Xác định đây có phải node lá hay không (có hiệu lực khi chỉ định `loadData`). `false` sẽ buộc TreeNode được coi là node cha | boolean | - |\n| key | Dùng cùng (default)ExpandedKeys / (default)CheckedKeys / (default)SelectedKeys. Lưu ý: phải là duy nhất trong tất cả treeNode của tree | string | (internal calculated position of treeNode) |\n| selectable | Đặt treeNode có thể được chọn hay không | boolean | true |\n| title | Tiêu đề | ReactNode | `---` |\n\n### Props của DirectoryTree\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| expandAction | Logic mở thư mục, các tuỳ chọn: false \\| `click` \\| `doubleClick` | string \\| boolean | `click` |\n\n## Lưu ý\n\nSố lượng treeNode có thể rất lớn, nhưng khi `checkable=true`, thời gian tính toán sẽ tăng lên. Vì vậy chúng tôi cache một số phép tính (ví dụ `this.treeNodesStates`) để tránh tính toán lặp. Tuy nhiên điều này kéo theo một số hạn chế. **Khi bạn tải treeNode bất đồng bộ, bạn nên render tree như sau**:\n\n" : "## API\n\n### Tree props\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| allowDrop | Whether to allow dropping on the node | ({ dropNode, dropPosition }) => boolean | - | × |\n| autoExpandParent | Whether to automatically expand a parent treeNode | boolean | false | × |\n| blockNode | Whether treeNode fill remaining horizontal space | boolean | false | × |\n| checkable | Add a Checkbox before the treeNodes | boolean | false | × |\n| checkedKeys | (Controlled) Specifies the keys of the checked treeNodes (PS: When this specifies the key of a treeNode which is also a parent treeNode, all the children treeNodes of will be checked; and vice versa, when it specifies the key of a treeNode which is a child treeNode, its parent treeNode will also be checked. When `checkable` and `checkStrictly` is true, its object has `checked` and `halfChecked` property. Regardless of whether the child or parent treeNode is checked, they won't impact each other | string\\[] \\| {checked: string\\[], halfChecked: string\\[]} | \\[] | × |\n| checkStrictly | Check treeNode precisely; parent treeNode and children treeNodes are not associated | boolean | false | × |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| defaultCheckedKeys | Specifies the keys of the default checked treeNodes | string\\[] | \\[] | × |\n| defaultExpandAll | Whether to expand all treeNodes by default | boolean | false | × |\n| defaultExpandedKeys | Specify the keys of the default expanded treeNodes | string\\[] | \\[] | × |\n| defaultExpandParent | If auto expand parent treeNodes when init | boolean | true | × |\n| defaultSelectedKeys | Specifies the keys of the default selected treeNodes | string\\[] | \\[] | × |\n| disabled | Whether the tree is disabled | boolean | false | × |\n| draggable | Specifies whether this Tree or the node is draggable. Use `icon: false` to disable drag handler icon | boolean \\| ((node: DataNode) => boolean) \\| { icon?: React.ReactNode \\| false, nodeDraggable?: (node: DataNode) => boolean } | false | × |\n| expandedKeys | (Controlled) Specifies the keys of the expanded treeNodes | string\\[] | \\[] | × |\n| fieldNames | Customize node title, key, children field name | object | { title: `title`, key: `key`, children: `children` } | × |\n| filterTreeNode | Defines a function to filter (highlight) treeNodes. When the function returns `true`, the corresponding treeNode will be highlighted | function(node) | - | × |\n| height | Config virtual scroll height. Will not support horizontal scroll when enabled | number | - | × |\n| icon | Insert a custom icon before the title. Need to set `showIcon` to true | ReactNode \\| (props) => ReactNode | - | × |\n| loadData | Load data asynchronously | function(node) | - | × |\n| loadedKeys | (Controlled) Set loaded tree nodes. Need to work with `loadData` | string\\[] | \\[] | × |\n| motion | Custom motion config for the tree | CSSMotionProps | - | × |\n| multiple | Allows selecting multiple treeNodes | boolean | false | × |\n| selectable | Whether it can be selected | boolean | true | × |\n| selectedKeys | (Controlled) Specifies the keys of the selected treeNodes, multiple selection needs to set `multiple` to true | string\\[] | - | × |\n| showIcon | Controls whether to display the `icon` node (no default style) | boolean | false | × |\n| showLine | Shows a connecting line | boolean \\| {showLeafIcon: ReactNode \\| ((props: AntTreeNodeProps) => ReactNode)} | false | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| switcherIcon | Customize expand/collapse icons for tree nodes (Will not rotate automatically in `showLine` mode) | ReactNode \\| ((props: AntTreeNodeProps) => ReactNode) | - | × |\n| switcherLoadingIcon | Customize loading icons for tree nodes | ReactNode | - | × |\n| titleRender | Customize tree node title render | (nodeData) => ReactNode | - | × |\n| treeData | The treeNodes data Array, if set it then you need not to construct children TreeNode. (key should be unique across the whole array) | array&lt;{ key, title, children, \\[disabled, selectable] }> | - | × |\n| virtual | Disable virtual scroll when set to false | boolean | true | × |\n| onCheck | Callback function for when the onCheck event occurs | function(checkedKeys, e:{checked: boolean, checkedNodes, node, event, halfCheckedKeys}) | - | × |\n| onDoubleClick | Callback function for when the user double clicks a treeNode | function(event, node) | - | × |\n| onDragEnd | Callback function for when the onDragEnd event occurs | function({event, node}) | - | × |\n| onDragEnter | Callback function for when the onDragEnter event occurs | function({event, node, expandedKeys}) | - | × |\n| onDragLeave | Callback function for when the onDragLeave event occurs | function({event, node}) | - | × |\n| onDragOver | Callback function for when the onDragOver event occurs | function({event, node}) | - | × |\n| onDragStart | Callback function for when the onDragStart event occurs | function({event, node}) | - | × |\n| onDrop | Callback function for when the onDrop event occurs | function({event, node, dragNode, dragNodesKeys}) | - | × |\n| onExpand | Callback function for when a treeNode is expanded or collapsed | function(expandedKeys, {expanded: boolean, node}) | - | × |\n| onLoad | Callback function for when a treeNode is loaded | function(loadedKeys, {event, node}) | - | × |\n| onRightClick | Callback function for when the user right clicks a treeNode | function({event, node}) | - | × |\n| onSelect | Callback function for when the user clicks a treeNode | function(selectedKeys, e:{selected: boolean, selectedNodes, node, event}) | - | × |\n\n### TreeNode props\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| checkable | When Tree is checkable, set TreeNode display Checkbox or not | boolean | - |\n| disableCheckbox | Disables the checkbox of the treeNode | boolean | false |\n| disabled | Disables the treeNode | boolean | false |\n| icon | Customize icon. When you pass component, whose render will receive full TreeNode props as component props | ReactNode \\| (props) => ReactNode | - |\n| isLeaf | Determines if this is a leaf node (effective when `loadData` is specified). `false` will force the TreeNode to be treated as a parent node | boolean | - |\n| key | Used with (default)ExpandedKeys / (default)CheckedKeys / (default)SelectedKeys. P.S.: It must be unique in all of treeNodes of the tree | string | (internal calculated position of treeNode) |\n| selectable | Set whether the treeNode can be selected | boolean | true |\n| title | Title | ReactNode | `---` |\n\n### DirectoryTree props\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| expandAction | Directory opening logic, options: false \\| `click` \\| `doubleClick` | string \\| boolean | `click` |\n\n## Note\n\nThe number of treeNodes can be very large, but when `checkable=true`, it will increase the compute time. So, we cache some calculations (e.g. `this.treeNodesStates`) to avoid double computing. But, this brings some restrictions. **When you load treeNodes asynchronously, you should render tree like this**:\n\n", "```jsx\n{\n  this.state.treeData.length ? (\n    <Tree>\n      {this.state.treeData.map((data) => (\n        <TreeNode />\n      ))}\n    </Tree>\n  ) : (\n    'loading tree'\n  );\n}\n```", vi ? "\n\n### Phương thức của Tree\n\n| Tên | Mô tả |\n| --- | --- |\n| scrollTo({ key: string \\| number; align?: 'top' \\| 'bottom' \\| 'auto'; offset?: number; autoExpand?: boolean }) | Cuộn đến item có key trong cuộn ảo. `autoExpand` mở rộng node đích ở chế độ uncontrolled |\n\n### Hook của Tree\n\n#### Tree.useTree\n\n`type Tree.useTree = (treeData: DataNode[], config: { fieldNames?: FieldNames }) => TreeInstance`\n\nCung cấp các tiện ích dữ liệu cho Tree. `getPath(key)` trả về các node entity từ gốc đến node đích, có thể dùng để cập nhật `expandedKeys` ở chế độ controlled.\n\n`getPath` có định danh hàm ổn định và đọc `treeData` mới nhất khi được gọi. Nếu bạn memoize một giá trị suy ra từ `getPath`, hãy đưa `treeData` và key tra cứu vào danh sách dependency, vì việc theo dõi dependency không thể quan sát dữ liệu được capture bên trong `getPath`.\n\n" : "\n\n### Tree Methods\n\n| Name | Description |\n| --- | --- |\n| scrollTo({ key: string \\| number; align?: 'top' \\| 'bottom' \\| 'auto'; offset?: number; autoExpand?: boolean }) | Scroll to key item in virtual scroll. `autoExpand` expands the target node in uncontrolled mode |\n\n### Tree Hooks\n\n#### Tree.useTree\n\n`type Tree.useTree = (treeData: DataNode[], config: { fieldNames?: FieldNames }) => TreeInstance`\n\nProvides Tree data utilities. `getPath(key)` returns the node entities from the root to the target node, which can be used to update `expandedKeys` in controlled mode.\n\n`getPath` has a stable function identity and reads the latest `treeData` when called. If you memoize a value derived from `getPath`, include `treeData` and the lookup key in the dependency list because dependency tracking cannot observe the data captured inside `getPath`.\n\n", "```tsx\nconst { getPath } = Tree.useTree(treeData, {});\n\nconst path = useMemo(() => getPath(selectedKey), [getPath, selectedKey, treeData]);\n```", "\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo13 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Tree" /></div></DocUnstyled>
      <DocMarkdown>{vi ? "## Câu hỏi thường gặp\n\n### Vì sao defaultExpandAll không có tác dụng với dữ liệu ajax?\n\nCác props có tiền tố `default` chỉ hoạt động khi khởi tạo. Vì vậy `defaultExpandAll` đã được thực thi xong khi ajax tải dữ liệu về. Bạn có thể kiểm soát `expandedKeys` hoặc render Tree sau khi dữ liệu đã tải để mở rộng tất cả node.\n\n### Giới hạn của cuộn ảo\n\nCuộn ảo chỉ render các item trong vùng nhìn thấy. Vì vậy không hỗ trợ độ rộng tự động (như `title` dài kèm cuộn ngang).\n\n### Node `disabled` trong tree hoạt động theo logic nào?\n\nTree thay đổi dữ liệu theo cơ chế lan truyền (conduction). Bao gồm việc chọn hoặc tự động mở rộng, trạng thái sẽ lan truyền lên node cha / node con cho đến khi gặp node hiện tại là `disabled`. Vì vậy nếu một node controlled là `disabled`, nó chỉ thay đổi trạng thái của chính nó và không ảnh hưởng các node khác. Ví dụ, một node cha có 3 node con và một trong số đó là `disabled`. Khi chọn node cha, chỉ 2 node con còn lại được chọn. Tương tự, khi chọn 2 node con này, node cha sẽ được chọn bất kể trạng thái chọn của node `disabled` là gì.\n\nLogic lan truyền này ngăn việc thay đổi trạng thái chọn của node cha `disabled` bằng cách chọn các node con, và người dùng cũng không thể sửa trực tiếp bằng cách nhấn, nhờ đó tránh xung đột khi tương tác. Nếu muốn thay đổi logic lan truyền này, bạn có thể tuỳ chỉnh bằng prop `checkStrictly`." : "## FAQ\n\n### Why defaultExpandAll not working on ajax data?\n\n`default` prefix props only work when initializing. So `defaultExpandAll` has already been executed when ajax loads data. You can control `expandedKeys` or render the Tree when data is loaded to realize expanding all nodes.\n\n### Virtual scroll limitation\n\nVirtual scroll only render items in visible region. Thus not support auto width (like long `title` with horizontal scroll).\n\n### What does `disabled` node work logic in the tree?\n\nTree change its data by conduction. Includes checked or auto expanded, it will conduction state to parent / children node until current node is `disabled`. So if a controlled node is `disabled`, it will only modify self state and not affect other nodes. For example, a parent node contains 3 child nodes and one of them is `disabled`. When check the parent node, it will only check rest 2 child nodes. As the same, when check these 2 child node, parent will be checked whatever checked state the `disabled` one is.\n\nThis conduction logic prevents modifying `disabled` parent checked state by checking children nodes, and users cannot modify directly with click which avoids interactive conflicts. If you want to modify this conduction logic, you can customize it with the `checkStrictly` prop."}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Display/Tree",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Danh sách cấu trúc nhiều cấp." } },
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
      description: { story: "Cách dùng cơ bản nhất, cho bạn biết cách dùng checkable, selectable, disabled, defaultExpandKeys, v.v." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Controlled Tree */
export const ControlledTree: Story = {
  name: "Controlled Tree",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Chế độ controlled giúp các node cha phản ánh trạng thái của node con một cách thông minh hơn." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** draggable */
export const Draggable: Story = {
  name: "draggable",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Kéo treeNode để chèn vào sau một treeNode khác hoặc chèn vào một TreeNode cha khác." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** load data asynchronously */
export const LoadDataAsynchronously: Story = {
  name: "load data asynchronously",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Tải dữ liệu bất đồng bộ khi nhấn để mở rộng một treeNode." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Searchable */
export const Searchable: Story = {
  name: "Searchable",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Tree có thể tìm kiếm." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Tree with line */
export const TreeWithLine: Story = {
  name: "Tree with line",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Tree có đường nối giữa các node, bật bằng `showLine`, tuỳ chỉnh icon định sẵn bằng `switcherIcon`." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Customize Icon */
export const CustomizeIcon: Story = {
  name: "Customize Icon",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh icon cho từng node." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** directory */
export const Directory: Story = {
  name: "directory",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Tree thư mục có sẵn. `multiple` hỗ trợ chọn bằng `ctrl(Windows)` / `command(Mac)`." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Customize collapse/expand icon */
export const CustomizeCollapseExpandIcon: Story = {
  name: "Customize collapse/expand icon",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ chỉnh icon thu gọn/mở rộng của node trong tree" },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Virtual scroll */
export const VirtualScroll: Story = {
  name: "Virtual scroll",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Dùng danh sách ảo (virtual list) qua prop `height`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Scroll to nested node */
export const ScrollToNestedNode: Story = {
  name: "Scroll to nested node",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "Ở chế độ controlled, dùng `Tree.useTree` để lấy đường dẫn node và cập nhật `expandedKeys` trước khi cuộn đến node đích." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Block Node */
export const BlockNode: Story = {
  name: "Block Node",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "" },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ chỉnh style [semantic dom](#semantic-dom) của Tree bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}
