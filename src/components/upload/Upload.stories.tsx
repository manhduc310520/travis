// Docs page and examples: upload. Third-party licences: NOTICE.md.
import type { Meta, StoryObj } from '@storybook/react-vite'
import { Canvas as DocCanvas, Markdown as DocMarkdown, Title as DocTitle, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import DemoBox from '../../../.storybook/DemoBox'
import ComponentTokenTable from '../../docs-kit/theme/builtins/ComponentTokenTable'
import Demo0 from "./demo/basic"
import Demo0Source from "./demo/basic.tsx?raw"
import Demo1 from "./demo/avatar"
import Demo1Source from "./demo/avatar.tsx?raw"
import Demo2 from "./demo/defaultFileList"
import Demo2Source from "./demo/defaultFileList.tsx?raw"
import Demo3 from "./demo/picture-card"
import Demo3Source from "./demo/picture-card.tsx?raw"
import Demo4 from "./demo/picture-circle"
import Demo4Source from "./demo/picture-circle.tsx?raw"
import Demo5 from "./demo/fileList"
import Demo5Source from "./demo/fileList.tsx?raw"
import Demo6 from "./demo/drag"
import Demo6Source from "./demo/drag.tsx?raw"
import Demo7 from "./demo/paste"
import Demo7Source from "./demo/paste.tsx?raw"
import Demo8 from "./demo/directory"
import Demo8Source from "./demo/directory.tsx?raw"
import Demo9 from "./demo/upload-manually"
import Demo9Source from "./demo/upload-manually.tsx?raw"
import Demo10 from "./demo/upload-png-only"
import Demo10Source from "./demo/upload-png-only.tsx?raw"
import Demo11 from "./demo/picture-style"
import Demo11Source from "./demo/picture-style.tsx?raw"
import Demo12 from "./demo/preview-file"
import Demo12Source from "./demo/preview-file.tsx?raw"
import Demo13 from "./demo/max-count"
import Demo13Source from "./demo/max-count.tsx?raw"
import Demo14 from "./demo/transform-file"
import Demo14Source from "./demo/transform-file.tsx?raw"
import Demo15 from "./demo/upload-with-aliyun-oss"
import Demo15Source from "./demo/upload-with-aliyun-oss.tsx?raw"
import Demo16 from "./demo/upload-custom-action-icon"
import Demo16Source from "./demo/upload-custom-action-icon.tsx?raw"
import Demo17 from "./demo/drag-sorting"
import Demo17Source from "./demo/drag-sorting.tsx?raw"
import Demo18 from "./demo/crop-image"
import Demo18Source from "./demo/crop-image.tsx?raw"
import Demo19 from "./demo/customize-progress-bar"
import Demo19Source from "./demo/customize-progress-bar.tsx?raw"
import Demo20 from "./demo/style-class"
import Demo20Source from "./demo/style-class.tsx?raw"
import Demo21 from "./demo/_semantic"

const css = ""

/** Docs page in the language of the Language toolbar (VN / EN). */
function DocsPage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <DocTitle />
      <DocMarkdown>{vi ? "Dùng để chọn và tải lên tệp, hoặc kéo và thả tệp vào để tải lên." : "Used to select and upload files or drag and drop files."}</DocMarkdown>
      <DocMarkdown>{vi ? "## Khi nào dùng\n\nTải lên (upload) là quá trình đăng tải thông tin (trang web, văn bản, hình ảnh, video, v.v.) lên máy chủ từ xa thông qua trang web hoặc công cụ tải lên.\n\n- Khi cần tải lên một hoặc nhiều tệp.\n- Khi cần hiển thị tiến trình tải lên.\n- Khi cần tải tệp lên bằng cách kéo và thả.\n\n## Ví dụ" : "## When To Use\n\nUploading is the process of publishing information (web pages, text, pictures, video, etc.) to a remote server via a web page or upload tool.\n\n- When you need to upload one or more files.\n- When you need to show the process of uploading.\n- When you need to upload files by dragging and dropping.\n\n## Examples"}</DocMarkdown>
      <DemoBox id="upload-demo-basic" title="Upload by clicking" of={UploadByClicking} code={Demo0Source}>
        <DocMarkdown>{vi ? "Chế độ cổ điển. Hộp thoại chọn tệp hiện ra khi bấm nút tải lên." : "Classic mode. File selection dialog pops up when upload button is clicked."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-avatar" title="Avatar" of={Avatar} code={Demo1Source}>
        <DocMarkdown>{vi ? "Bấm để tải lên ảnh đại diện của người dùng, đồng thời kiểm tra kích thước và định dạng ảnh bằng `beforeUpload`.\n\n> Giá trị trả về của hàm `beforeUpload` có thể là một Promise để kiểm tra bất đồng bộ." : "Click to upload user's avatar, and validate size and format of picture with `beforeUpload`.\n\n> The return value of function `beforeUpload` can be a Promise to check asynchronously."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-defaultfilelist" title="Default Files" of={DefaultFiles} code={Demo2Source}>
        <DocMarkdown>{vi ? "Dùng `defaultFileList` cho các tệp đã tải lên khi trang khởi tạo." : "Use `defaultFileList` for uploaded files when page init."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-picture-card" title="Pictures Wall" of={PicturesWall} code={Demo3Source}>
        <DocMarkdown>{vi ? "Sau khi người dùng tải ảnh lên, ảnh thu nhỏ sẽ hiển thị trong danh sách. Nút tải lên sẽ biến mất khi số lượng đạt giới hạn." : "After users upload picture, the thumbnail will be shown in list. The upload button will disappear when count meets limitation."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-picture-circle" title="Pictures with picture-circle type" of={PicturesWithPictureCircleType} code={Demo4Source}>
        <DocMarkdown>{vi ? "Cách hiển thị thay thế cho picture-card." : "Alternative display for picture-card."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-filelist" title="Complete control over file list" of={CompleteControlOverFileList} code={Demo5Source}>
        <DocMarkdown>{vi ? "Bạn có thể kiểm soát hoàn toàn danh sách tệp bằng cách cấu hình `fileList`, từ đó làm được nhiều chức năng tuỳ biến. Dưới đây là hai trường hợp:\n\n1. Giới hạn số lượng tệp tải lên.\n\n2. Đọc từ response và hiển thị liên kết tệp." : "You can gain full control over filelist by configuring `fileList`. You can accomplish all kinds of customized functions. The following shows two circumstances:\n\n1. limit the number of uploaded files.\n\n2. read from response and show file link."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-drag" title="Drag and Drop" of={DragAndDrop} code={Demo6Source}>
        <DocMarkdown>{vi ? "Bạn có thể kéo tệp vào một vùng chỉ định để tải lên. Ngoài ra cũng có thể tải lên bằng cách chọn tệp.\n\nTrên các trình duyệt hiện đại, có thể tải lên nhiều tệp cùng lúc bằng cách thêm thuộc tính `multiple` cho input." : "You can drag files to a specific area, to upload. Alternatively, you can also upload by selecting.\n\nWe can upload several files at once in modern browsers by giving the input the `multiple` attribute."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-paste" title="Paste" of={Paste} code={Demo7Source}>
        <DocMarkdown>{vi ? "Sao chép tệp rồi dán vào bất kỳ đâu trên trang để tải lên." : "Copy the file and paste it anywhere on the page to upload."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-directory" title="Upload directory" of={UploadDirectory} code={Demo8Source}>
        <DocMarkdown>{vi ? "Bạn có thể chọn và tải lên cả một thư mục. [Có thể vẫn chọn được tệp khi tải thư mục lên trong Safari không?](#co-th-vn-chn-c-tp-khi-ti-th-mc-len-trong-safari-khong)" : "You can select and upload a whole directory. [Can still select files when uploading a folder in Safari?](#can-still-select-files-when-uploading-a-folder-in-safari)"}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-upload-manually" title="Upload manually" of={UploadManually} code={Demo9Source}>
        <DocMarkdown>{vi ? "Tải tệp lên thủ công sau khi `beforeUpload` trả về `false`." : "Upload files manually after `beforeUpload` returns `false`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-upload-png-only" title="Upload png file only" of={UploadPngFileOnly} code={Demo10Source}>
        <DocMarkdown>{vi ? "`beforeUpload` chỉ chặn hành vi tải lên khi trả về false hoặc reject promise; tệp bị chặn vẫn hiển thị trong danh sách. Đây là ví dụ để loại các tệp bị chặn khỏi danh sách bằng cách trả về `UPLOAD.LIST_IGNORE`." : "`beforeUpload` only prevent upload behavior when return false or reject promise, the prevented file would still show in file list. Here is the example you can keep prevented files out of list by return `UPLOAD.LIST_IGNORE`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-picture-style" title="Pictures with list style" of={PicturesWithListStyle} code={Demo11Source}>
        <DocMarkdown>{vi ? "Nếu tệp tải lên là ảnh, có thể hiển thị ảnh thu nhỏ." : "If uploaded file is a picture, the thumbnail can be shown."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-preview-file" title="Customize preview file" of={CustomizePreviewFile} code={Demo12Source}>
        <DocMarkdown>{vi ? "Tuỳ biến bản xem trước cục bộ. Có thể xử lý cả các tệp không phải ảnh như video." : "Customize local preview. Can handle with non-image format files such as video."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-max-count" title="Max Count" of={MaxCount} code={Demo13Source}>
        <DocMarkdown>{vi ? "Giới hạn số tệp bằng `maxCount`. Khi `maxCount` là `1`, tệp mới sẽ thay thế tệp hiện tại." : "Limit files with `maxCount`. Will replace current one when `maxCount` is `1`."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-transform-file" title="Transform file before request" of={TransformFileBeforeRequest} code={Demo14Source}>
        <DocMarkdown>{vi ? "Dùng `beforeUpload` để biến đổi tệp trước khi gửi request, ví dụ thêm watermark." : "Use `beforeUpload` for transform file before request such as add a watermark."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-upload-with-aliyun-oss" title="Aliyun OSS" of={AliyunOSS} code={Demo15Source}>
        <DocMarkdown>{vi ? "Ví dụ dùng Aliyun OSS để tải lên." : "Use Aliyun OSS upload example."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-upload-custom-action-icon" title="Custom action icon and extra info" of={CustomActionIconAndExtraInfo} code={Demo16Source}>
        <DocMarkdown>{vi ? "Dùng `showUploadList` để tuỳ biến icon thao tác và thông tin bổ sung của tệp." : "Use `showUploadList` for custom action icons and extra information of files."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-drag-sorting" title="Drag sorting of uploadList" of={DragSortingOfUploadList} code={Demo17Source}>
        <DocMarkdown>{vi ? "Dùng `itemRender`, ta có thể tích hợp upload với [dnd-kit](https://github.com/clauderic/dnd-kit) để kéo sắp xếp uploadList." : "By using `itemRender`, we can integrate upload with [dnd-kit](https://github.com/clauderic/dnd-kit) to implement drag sorting of uploadList."}</DocMarkdown>
        <p className="fabi-sb-deps">{vi ? "Cần cài thêm:" : "Also install:"} <code>@dnd-kit/core</code>, <code>@dnd-kit/sortable</code>, <code>@dnd-kit/utilities</code></p>
      </DemoBox>
      <DemoBox id="upload-demo-crop-image" title="Crop image before uploading" of={CropImageBeforeUploading} code={Demo18Source}>
        <DocMarkdown>{vi ? "Dùng @fabi/ui/img-crop để cắt ảnh trước khi tải lên." : "Use @fabi/ui/img-crop to crop image before uploading."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-customize-progress-bar" title="Customize Progress Bar" of={CustomizeProgressBar} code={Demo19Source}>
        <DocMarkdown>{vi ? "Dùng `progress` để tuỳ biến thanh tiến trình." : "Use `progress` for customize progress bar."}</DocMarkdown>
      </DemoBox>
      <DemoBox id="upload-demo-style-class" title="Custom semantic dom styling" of={CustomSemanticDomStyling} code={Demo20Source}>
        <DocMarkdown>{vi ? "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Upload bằng cách truyền object/hàm qua `classNames` và `styles`." : "You can customize the [semantic dom](#semantic-dom) style of Upload components by passing objects/functions through `classNames` and `styles`."}</DocMarkdown>
      </DemoBox>
      <DocMarkdown>{[vi ? "## API\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định | Cấu hình chung |\n| --- | --- | --- | --- | --- |\n| accept | Các loại tệp được chấp nhận. Xem [input accept Attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept) | string \\| [AcceptObject](#acceptobject) | - | ✓ |\n| action | URL tải lên | string \\| (file) => Promise&lt;string> | - | × |\n| beforeUpload | Hàm hook được chạy trước khi tải lên. Việc tải lên sẽ bị dừng nếu trả về `false` hoặc một Promise bị reject. Khi giá trị trả về là `Upload.LIST_IGNORE`, danh sách các tệp đã tải lên sẽ bỏ qua tệp đó. **Cảnh báo: hàm này không được hỗ trợ trên IE9** | (file: [RcFile](#rcfile), fileList: [RcFile[]](#rcfile)) => boolean \\| Promise&lt;File> \\| `Upload.LIST_IGNORE` | - | × |\n| customRequest | Ghi đè hành vi xhr mặc định, cho phép tuỳ biến thêm và tự triển khai XMLHttpRequest | ( options: [RequestOptions](#requestoptions), info: { defaultRequest: (option: [RequestOptions](#requestoptions)) => void; } ) => void | - | ✓ |\n| classNames | Tuỳ biến class cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| data | Tham số bổ sung khi tải lên, hoặc hàm trả về tham số bổ sung | object \\| (file) => object \\| Promise&lt;object> | - | × |\n| defaultFileList | Danh sách mặc định các tệp đã tải lên | object\\[] | - | × |\n| directory | Hỗ trợ tải lên cả thư mục ([caniuse](https://caniuse.com/#feat=input-file-directory)) | boolean | false | × |\n| disabled | Vô hiệu hoá nút tải lên. Khi tuỳ biến children của Upload, hãy truyền thuộc tính `disabled` cho node con để hiệu ứng vô hiệu hoá được hiển thị nhất quán. | boolean | false | × |\n| fileList | Danh sách các tệp đã tải lên (controlled). | [UploadFile](#uploadfile)\\[] | - | × |\n| headers | Đặt header cho request | object | - | × |\n| iconRender | Tuỳ biến icon hiển thị | (file: UploadFile, listType?: UploadListType) => ReactNode | - | × |\n| isImageUrl | Tuỳ biến việc có render &lt;img /> trong ảnh thu nhỏ hay không | (file: UploadFile) => boolean | (inside implementation) | × |\n| itemRender | Tuỳ biến từng mục của uploadList | (originNode: ReactElement, file: UploadFile, fileList: object\\[], actions: { download: function, preview: function, remove: function }) => React.ReactNode | - | × |\n| listType | Stylesheet dựng sẵn, hỗ trợ bốn kiểu: `text`, `picture`, `picture-card` hoặc `picture-circle` | string | `text` | × |\n| maxCount | Giới hạn số tệp tải lên. Khi `maxCount` là `1`, tệp mới sẽ thay thế tệp hiện tại | number | - | × |\n| method | Phương thức http của request tải lên | string | `post` | × |\n| multiple | Có hỗ trợ chọn nhiều tệp hay không. Khi multiple được đặt là true, có thể giữ CTRL để chọn nhiều tệp | boolean | false | × |\n| name | Tên của tệp tải lên | string | `file` | × |\n| openFileDialogOnClick | Bấm để mở hộp thoại chọn tệp | boolean | true | × |\n| pastable | Hỗ trợ dán tệp | boolean | false | × |\n| previewFile | Tuỳ biến logic xem trước tệp | (file: File \\| Blob) => Promise&lt;dataURL: string> | - | × |\n| progress | Tuỳ biến thanh tiến trình | ProgressProps (chỉ hỗ trợ `type=\"line\"`) | { strokeWidth: 2, showInfo: false } | ✓ |\n| showUploadList | Có hiển thị danh sách tải lên mặc định hay không; có thể là object để chỉ định riêng `extra`, `showPreviewIcon`, `showRemoveIcon`, `showDownloadIcon`, `removeIcon` và `downloadIcon` | boolean \\| { extra?: ReactNode \\| (file: UploadFile) => ReactNode, showPreviewIcon?: boolean \\| (file: UploadFile) => boolean, showDownloadIcon?: boolean \\| (file: UploadFile) => boolean, showRemoveIcon?: boolean \\| (file: UploadFile) => boolean, previewIcon?: ReactNode \\| (file: UploadFile) => ReactNode, removeIcon?: ReactNode \\| (file: UploadFile) => ReactNode, downloadIcon?: ReactNode \\| (file: UploadFile) => ReactNode } | true | × |\n| styles | Tuỳ biến style inline cho từng cấu trúc semantic bên trong component. Hỗ trợ object hoặc hàm. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| withCredentials | Gửi kèm cookie khi tải lên bằng ajax | boolean | false | × |\n| onChange | Hàm callback, được chạy khi trạng thái tải lên thay đổi. Được kích hoạt ở mọi giai đoạn của quá trình tải lên. Xem [onChange](#onchange) | function | - | × |\n| onDrop | Hàm callback được chạy khi tệp được kéo và thả vào vùng tải lên | (event: React.DragEvent) => void | - | × |\n| onDownload | Hàm xử lý khi bấm tải tệp xuống; truyền hàm để chạy logic của bạn, nếu không truyền thì mặc định mở tab mới | function(file): void | (Jump to new TAB) | × |\n| onPreview | Hàm callback, được chạy khi bấm vào liên kết tệp hoặc icon xem trước | function(file) | - | × |\n| onRemove | Hàm callback, được chạy khi bấm nút xoá tệp; thao tác xoá sẽ bị chặn khi giá trị trả về là false hoặc một Promise resolve(false) hoặc reject | function(file): boolean \\| Promise | - | × |\n\n## Interface\n\n### RcFile\n\nMở rộng [File](https://developer.mozilla.org/en-US/docs/Web/API/File).\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| uid | id duy nhất. Tự động sinh khi không được cung cấp | string | - |\n| lastModifiedDate | Đối tượng Date cho biết ngày giờ tệp được sửa đổi lần cuối | date | - |\n\n### UploadFile\n\nMở rộng [File](https://developer.mozilla.org/en-US/docs/Web/API/File) với các prop bổ sung.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| crossOrigin | Thuộc tính cài đặt CORS | `'anonymous'` \\| `'use-credentials'` \\| `''` | - |\n| name | Tên tệp | string | - |\n| percent | Phần trăm tiến trình tải lên | number | - |\n| status | Trạng thái tải lên. Hiển thị style khác nhau khi được cấu hình | `error` \\| `done` \\| `uploading` \\| `removed` | - |\n| thumbUrl | URL ảnh thu nhỏ | string | - |\n| uid | id duy nhất. Tự động sinh khi không được cung cấp | string | - |\n| url | URL tải xuống | string | - |\n\n### RequestOptions\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| action | URL tải lên | string | - |\n| data | Tham số bổ sung khi tải lên, hoặc hàm trả về tham số bổ sung | Record&lt;string, unknown> | - |\n| filename | tên tệp | string | - |\n| file | Đối tượng File chứa thông tin tải lên | [UploadFile](#uploadfile) | - |\n| withCredentials | Gửi kèm cookie khi tải lên bằng ajax | boolean | - |\n| headers | Đặt header cho request | Record&lt;string, string> | - |\n| method | Phương thức http của request tải lên | string | - |\n| onProgress | Callback sự kiện tiến trình | (event: object, file: UploadFile) => void | - |\n| onError | Callback lỗi khi tải lên thất bại | (event: object, body?: object) => void | - |\n| onSuccess | Callback thành công khi tải lên hoàn tất | (body: object, fileOrXhr?: UploadFile \\| XMLHttpRequest) => void | - |\n\n### onChange\n\n> 💡 Hàm này được gọi khi quá trình tải lên đang diễn ra, đã hoàn tất hoặc thất bại.\n\nKhi trạng thái tải lên thay đổi, hàm trả về:\n\n" : "## API\n\n| Property | Description | Type | Default | Global Config |\n| --- | --- | --- | --- | --- |\n| accept | File types that can be accepted. See [input accept Attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept) | string \\| [AcceptObject](#acceptobject) | - | ✓ |\n| action | Uploading URL | string \\| (file) => Promise&lt;string> | - | × |\n| beforeUpload | Hook function which will be executed before uploading. Uploading will be stopped with `false` or a rejected Promise returned. When returned value is `Upload.LIST_IGNORE`, the list of files that have been uploaded will ignore it. **Warning: this function is not supported in IE9** | (file: [RcFile](#rcfile), fileList: [RcFile[]](#rcfile)) => boolean \\| Promise&lt;File> \\| `Upload.LIST_IGNORE` | - | × |\n| customRequest | Override for the default xhr behavior allowing for additional customization and the ability to implement your own XMLHttpRequest | ( options: [RequestOptions](#requestoptions), info: { defaultRequest: (option: [RequestOptions](#requestoptions)) => void; } ) => void | - | ✓ |\n| classNames | Customize class for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), string> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), string> | - | ✓ |\n| data | Uploading extra params or function which can return uploading extra params | object \\| (file) => object \\| Promise&lt;object> | - | × |\n| defaultFileList | Default list of files that have been uploaded | object\\[] | - | × |\n| directory | Support upload whole directory ([caniuse](https://caniuse.com/#feat=input-file-directory)) | boolean | false | × |\n| disabled | Disable upload button. When customizing Upload children, please pass the `disabled` attribute to the child node at the same time to ensure the disabled rendering effect is consistent. | boolean | false | × |\n| fileList | List of files that have been uploaded (controlled). | [UploadFile](#uploadfile)\\[] | - | × |\n| headers | Set request headers | object | - | × |\n| iconRender | Custom show icon | (file: UploadFile, listType?: UploadListType) => ReactNode | - | × |\n| isImageUrl | Customize if render &lt;img /> in thumbnail | (file: UploadFile) => boolean | (inside implementation) | × |\n| itemRender | Custom item of uploadList | (originNode: ReactElement, file: UploadFile, fileList: object\\[], actions: { download: function, preview: function, remove: function }) => React.ReactNode | - | × |\n| listType | Built-in stylesheets, support for four types: `text`, `picture`, `picture-card` or `picture-circle` | string | `text` | × |\n| maxCount | Limit the number of uploaded files. Will replace current one when `maxCount` is `1` | number | - | × |\n| method | The http method of upload request | string | `post` | × |\n| multiple | Whether to support selected multiple files. You can select multiple files with CTRL holding down while multiple is set to be true | boolean | false | × |\n| name | The name of uploading file | string | `file` | × |\n| openFileDialogOnClick | Click open file dialog | boolean | true | × |\n| pastable | Support paste file | boolean | false | × |\n| previewFile | Customize preview file logic | (file: File \\| Blob) => Promise&lt;dataURL: string> | - | × |\n| progress | Custom progress bar | ProgressProps (support `type=\"line\"` only) | { strokeWidth: 2, showInfo: false } | ✓ |\n| showUploadList | Whether to show default upload list, could be an object to specify `extra`, `showPreviewIcon`, `showRemoveIcon`, `showDownloadIcon`, `removeIcon` and `downloadIcon` individually | boolean \\| { extra?: ReactNode \\| (file: UploadFile) => ReactNode, showPreviewIcon?: boolean \\| (file: UploadFile) => boolean, showDownloadIcon?: boolean \\| (file: UploadFile) => boolean, showRemoveIcon?: boolean \\| (file: UploadFile) => boolean, previewIcon?: ReactNode \\| (file: UploadFile) => ReactNode, removeIcon?: ReactNode \\| (file: UploadFile) => ReactNode, downloadIcon?: ReactNode \\| (file: UploadFile) => ReactNode } | true | × |\n| styles | Customize inline style for each semantic structure inside the component. Supports object or function. | Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> \\| (info: { props })=> Record&lt;[SemanticDOM](#semantic-dom), CSSProperties> | - | ✓ |\n| withCredentials | The ajax upload with cookie sent | boolean | false | × |\n| onChange | A callback function, can be executed when uploading state is changing. It will trigger by every uploading phase. see [onChange](#onchange) | function | - | × |\n| onDrop | A callback function executed when files are dragged and dropped into the upload area | (event: React.DragEvent) => void | - | × |\n| onDownload | Click the method to download the file, pass the method to perform the method logic, and do not pass the default jump to the new TAB | function(file): void | (Jump to new TAB) | × |\n| onPreview | A callback function, will be executed when the file link or preview icon is clicked | function(file) | - | × |\n| onRemove | A callback function, will be executed when removing file button is clicked, remove event will be prevented when the return value is false or a Promise which resolve(false) or reject | function(file): boolean \\| Promise | - | × |\n\n## Interface\n\n### RcFile\n\nExtends [File](https://developer.mozilla.org/en-US/docs/Web/API/File).\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| uid | unique id. Will auto-generate when not provided | string | - |\n| lastModifiedDate | A Date object indicating the date and time at which the file was last modified | date | - |\n\n### UploadFile\n\nExtends [File](https://developer.mozilla.org/en-US/docs/Web/API/File) with additional props.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| crossOrigin | CORS settings attributes | `'anonymous'` \\| `'use-credentials'` \\| `''` | - |\n| name | File name | string | - |\n| percent | Upload progress percent | number | - |\n| status | Upload status. Show different style when configured | `error` \\| `done` \\| `uploading` \\| `removed` | - |\n| thumbUrl | Thumb image url | string | - |\n| uid | unique id. Will auto-generate when not provided | string | - |\n| url | Download url | string | - |\n\n### RequestOptions\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| action | Uploading URL | string | - |\n| data | Uploading extra params or function which can return uploading extra params | Record&lt;string, unknown> | - |\n| filename | file name | string | - |\n| file | File object containing upload information | [UploadFile](#uploadfile) | - |\n| withCredentials | The ajax upload with cookie sent | boolean | - |\n| headers | Set request headers | Record&lt;string, string> | - |\n| method | The http method of upload request | string | - |\n| onProgress | Progress event callback | (event: object, file: UploadFile) => void | - |\n| onError | Error callback when upload fails | (event: object, body?: object) => void | - |\n| onSuccess | Success callback when upload completes | (body: object, fileOrXhr?: UploadFile \\| XMLHttpRequest) => void | - |\n\n### onChange\n\n> 💡 The function will be called when uploading is in progress, completed, or failed.\n\nWhen uploading state change, it returns:\n\n", "```jsx\n{\n  file: { /* ... */ },\n  fileList: [ /* ... */ ],\n  event: { /* ... */ },\n}\n```", vi ? "\n\n1. `file` Đối tượng tệp của thao tác hiện tại.\n\n" : "\n\n1. `file` File object for the current operation.\n\n", "   ```jsx\n   {\n      uid: 'uid',      // unique identifier, negative is recommended, to prevent interference with internally generated id\n      name: 'xx.png',   // file name\n      status: 'done' | 'uploading' | 'error' | 'removed', // Intercepted file by beforeUpload doesn't have a status field.\n      response: '{\"status\": \"success\"}', // response from server\n      linkProps: '{\"download\": \"image\"}', // additional HTML props of file link\n      xhr: 'XMLHttpRequest{ ... }', // XMLHttpRequest Header\n   }\n   ```", vi ? "\n\n2. `fileList` danh sách tệp hiện tại\n\n3. `event` response từ máy chủ, bao gồm tiến trình tải lên, được các trình duyệt nâng cao hỗ trợ.\n\n### AcceptObject\n\n" : "\n\n2. `fileList` current list of files\n\n3. `event` response from the server, including uploading progress, supported by advanced browsers.\n\n### AcceptObject\n\n", "```typescript\n{\n  format: string;\n  filter?: 'native' | ((file: RcFile) => boolean);\n}\n```", vi ? "\n\nĐối tượng cấu hình cho quy tắc chấp nhận loại tệp.\n\n| Thuộc tính | Mô tả | Kiểu | Mặc định |\n| --- | --- | --- | --- |\n| format | Các loại tệp được chấp nhận, giống thuộc tính accept gốc của input. Hỗ trợ MIME type, phần mở rộng tệp, v.v. Xem [input accept Attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept) | string | - |\n| filter | Quy tắc lọc tệp. Khi đặt là `'native'`, dùng cách lọc gốc của trình duyệt; khi đặt là một hàm, cho phép tuỳ biến logic lọc. Hàm trả về `true` để chấp nhận tệp, `false` để từ chối | `'native'` \\| `(file: RcFile) => boolean` | - |\n\n## Semantic DOM" : "\n\nConfiguration object for file type acceptance rules.\n\n| Property | Description | Type | Default |\n| --- | --- | --- | --- |\n| format | Accepted file types, same as native input accept attribute. Supports MIME types, file extensions, etc. See [input accept Attribute](https://developer.mozilla.org/en-US/docs/Web/HTML/Element/input/file#accept) | string | - |\n| filter | File filtering rule. When set to `'native'`, uses browser native filtering behavior; when set to a function, allows custom filtering logic. Function returns `true` to accept the file, `false` to reject | `'native'` \\| `(file: RcFile) => boolean` | - |\n\n## Semantic DOM"].join('')}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block fabi-sb-semantic"><Demo21 /></div></DocUnstyled>
      <DocMarkdown>{"## Design Token"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ComponentTokenTable component="Upload" /></div></DocUnstyled>
      <DocMarkdown>{[vi ? "## Câu hỏi thường gặp\n\n### Làm sao triển khai phía máy chủ cho tính năng tải lên?\n\n- Bạn có thể tham khảo [jQuery-File-Upload](https://github.com/blueimp/jQuery-File-Upload/wiki#server-side) về cách triển khai giao diện tải lên phía máy chủ.\n- Có một ví dụ mock bằng express trong rc-upload.\n\n### Tôi muốn hiển thị liên kết tải xuống.\n\nHãy đặt thuộc tính `url` cho từng mục trong `fileList` để điều khiển nội dung của liên kết.\n\n### Vì sao `fileList` đang được kiểm soát lại không kích hoạt cập nhật `status` của `onChange` khi tệp không nằm trong danh sách?\n\n`onChange` chỉ được kích hoạt khi tệp nằm trong danh sách, và sẽ bỏ qua mọi sự kiện của tệp đã bị xoá khỏi danh sách.\n\n### Vì sao `onChange` đôi khi trả về đối tượng File, đôi khi lại trả về { originFileObj: File }?\n\nĐể tương thích, ta trả về đối tượng File khi `beforeUpload` trả về `false`. Tệp gốc cũng lấy được qua `info.file.originFileObj`.\n\n### Vì sao đôi khi Chrome không tải lên được?\n\nViệc cập nhật Chrome cũng có thể làm hỏng tính năng tải lên gốc. Hãy khởi động lại Chrome để hoàn tất việc tải lên.\n\n### Có thể vẫn chọn được tệp khi tải thư mục lên trong Safari không?\n\nBên trong component Upload, ta dùng các thuộc tính `directory` và `webkitdirectory` để điều khiển input chọn thư mục, nhưng trong cách triển khai của Safari, [trình duyệt không ngăn người dùng chọn tệp](https://stackoverflow.com/q/55649945/3040605). Bạn có thể giải quyết vấn đề này thông qua cấu hình `accept`, ví dụ:\n\n" : "## FAQ\n\n### How do I implement upload server side?\n\n- You can consult [jQuery-File-Upload](https://github.com/blueimp/jQuery-File-Upload/wiki#server-side) about how to implement server side upload interface.\n- There is a mock example of express in rc-upload.\n\n### I want to display download links.\n\nPlease set property `url` of each item in `fileList` to control the content of the link.\n\n### Why will the `fileList` that's in control not trigger `onChange` `status` update when the file is not in the list?\n\n`onChange` will only trigger when the file is in the list, it will ignore any events removed from the list.\n\n### Why does `onChange` sometimes return File object and other times return { originFileObj: File }?\n\nFor compatible case, we return File object when `beforeUpload` return `false`. The original file is also available as `info.file.originFileObj`.\n\n### Why sometimes Chrome can not upload?\n\nChrome update will also break native upload. Please restart Chrome to finish the upload job.\n\n### Can still select files when uploading a folder in Safari?\n\nInside the upload component, we use the `directory` and `webkitdirectory` properties to control the input to implement folder selection, but it seems that in Safari's implementation, [it doesn't prevent users from selecting files](https://stackoverflow.com/q/55649945/3040605). You can solve this issue through `accept` configuration, for example:\n\n", "```tsx\naccept = {\n  // Do not allow selecting any files\n  format: `.${'n'.repeat(100)}`,\n  // Accept all files within the folder after folder selection\n  filter: () => true,\n};\n```", ""].join('')}</DocMarkdown>
    </>
  )
}

const meta = {
  title: "Components/Data Entry/Upload",
  tags: ['autodocs'],
  decorators: [(Story) => (<>{css && <style>{css}</style>}<Story /></>)],
  parameters: {
    docs: { page: DocsPage, description: { component: "Dùng để chọn và tải lên tệp, hoặc kéo và thả tệp vào để tải lên." } },
  },
} satisfies Meta

export default meta
type Story = StoryObj<typeof meta>

/** Upload by clicking */
export const UploadByClicking: Story = {
  name: "Upload by clicking",
  render: () => <Demo0 />,
  parameters: {
    docs: {
      description: { story: "Chế độ cổ điển. Hộp thoại chọn tệp hiện ra khi bấm nút tải lên." },
      source: { code: Demo0Source, language: 'tsx' },
    },
  },
}

/** Avatar */
export const Avatar: Story = {
  name: "Avatar",
  render: () => <Demo1 />,
  parameters: {
    docs: {
      description: { story: "Bấm để tải lên ảnh đại diện của người dùng, đồng thời kiểm tra kích thước và định dạng ảnh bằng `beforeUpload`.\n\n> Giá trị trả về của hàm `beforeUpload` có thể là một Promise để kiểm tra bất đồng bộ." },
      source: { code: Demo1Source, language: 'tsx' },
    },
  },
}

/** Default Files */
export const DefaultFiles: Story = {
  name: "Default Files",
  render: () => <Demo2 />,
  parameters: {
    docs: {
      description: { story: "Dùng `defaultFileList` cho các tệp đã tải lên khi trang khởi tạo." },
      source: { code: Demo2Source, language: 'tsx' },
    },
  },
}

/** Pictures Wall */
export const PicturesWall: Story = {
  name: "Pictures Wall",
  render: () => <Demo3 />,
  parameters: {
    docs: {
      description: { story: "Sau khi người dùng tải ảnh lên, ảnh thu nhỏ sẽ hiển thị trong danh sách. Nút tải lên sẽ biến mất khi số lượng đạt giới hạn." },
      source: { code: Demo3Source, language: 'tsx' },
    },
  },
}

/** Pictures with picture-circle type */
export const PicturesWithPictureCircleType: Story = {
  name: "Pictures with picture-circle type",
  render: () => <Demo4 />,
  parameters: {
    docs: {
      description: { story: "Cách hiển thị thay thế cho picture-card." },
      source: { code: Demo4Source, language: 'tsx' },
    },
  },
}

/** Complete control over file list */
export const CompleteControlOverFileList: Story = {
  name: "Complete control over file list",
  render: () => <Demo5 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể kiểm soát hoàn toàn danh sách tệp bằng cách cấu hình `fileList`, từ đó làm được nhiều chức năng tuỳ biến. Dưới đây là hai trường hợp:\n\n1. Giới hạn số lượng tệp tải lên.\n\n2. Đọc từ response và hiển thị liên kết tệp." },
      source: { code: Demo5Source, language: 'tsx' },
    },
  },
}

/** Drag and Drop */
export const DragAndDrop: Story = {
  name: "Drag and Drop",
  render: () => <Demo6 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể kéo tệp vào một vùng chỉ định để tải lên. Ngoài ra cũng có thể tải lên bằng cách chọn tệp.\n\nTrên các trình duyệt hiện đại, có thể tải lên nhiều tệp cùng lúc bằng cách thêm thuộc tính `multiple` cho input." },
      source: { code: Demo6Source, language: 'tsx' },
    },
  },
}

/** Paste */
export const Paste: Story = {
  name: "Paste",
  render: () => <Demo7 />,
  parameters: {
    docs: {
      description: { story: "Sao chép tệp rồi dán vào bất kỳ đâu trên trang để tải lên." },
      source: { code: Demo7Source, language: 'tsx' },
    },
  },
}

/** Upload directory */
export const UploadDirectory: Story = {
  name: "Upload directory",
  render: () => <Demo8 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể chọn và tải lên cả một thư mục. [Có thể vẫn chọn được tệp khi tải thư mục lên trong Safari không?](#co-th-vn-chn-c-tp-khi-ti-th-mc-len-trong-safari-khong)" },
      source: { code: Demo8Source, language: 'tsx' },
    },
  },
}

/** Upload manually */
export const UploadManually: Story = {
  name: "Upload manually",
  render: () => <Demo9 />,
  parameters: {
    docs: {
      description: { story: "Tải tệp lên thủ công sau khi `beforeUpload` trả về `false`." },
      source: { code: Demo9Source, language: 'tsx' },
    },
  },
}

/** Upload png file only */
export const UploadPngFileOnly: Story = {
  name: "Upload png file only",
  render: () => <Demo10 />,
  parameters: {
    docs: {
      description: { story: "`beforeUpload` chỉ chặn hành vi tải lên khi trả về false hoặc reject promise; tệp bị chặn vẫn hiển thị trong danh sách. Đây là ví dụ để loại các tệp bị chặn khỏi danh sách bằng cách trả về `UPLOAD.LIST_IGNORE`." },
      source: { code: Demo10Source, language: 'tsx' },
    },
  },
}

/** Pictures with list style */
export const PicturesWithListStyle: Story = {
  name: "Pictures with list style",
  render: () => <Demo11 />,
  parameters: {
    docs: {
      description: { story: "Nếu tệp tải lên là ảnh, có thể hiển thị ảnh thu nhỏ." },
      source: { code: Demo11Source, language: 'tsx' },
    },
  },
}

/** Customize preview file */
export const CustomizePreviewFile: Story = {
  name: "Customize preview file",
  render: () => <Demo12 />,
  parameters: {
    docs: {
      description: { story: "Tuỳ biến bản xem trước cục bộ. Có thể xử lý cả các tệp không phải ảnh như video." },
      source: { code: Demo12Source, language: 'tsx' },
    },
  },
}

/** Max Count */
export const MaxCount: Story = {
  name: "Max Count",
  render: () => <Demo13 />,
  parameters: {
    docs: {
      description: { story: "Giới hạn số tệp bằng `maxCount`. Khi `maxCount` là `1`, tệp mới sẽ thay thế tệp hiện tại." },
      source: { code: Demo13Source, language: 'tsx' },
    },
  },
}

/** Transform file before request */
export const TransformFileBeforeRequest: Story = {
  name: "Transform file before request",
  render: () => <Demo14 />,
  parameters: {
    docs: {
      description: { story: "Dùng `beforeUpload` để biến đổi tệp trước khi gửi request, ví dụ thêm watermark." },
      source: { code: Demo14Source, language: 'tsx' },
    },
  },
}

/** Aliyun OSS */
export const AliyunOSS: Story = {
  name: "Aliyun OSS",
  render: () => <Demo15 />,
  parameters: {
    docs: {
      description: { story: "Ví dụ dùng Aliyun OSS để tải lên." },
      source: { code: Demo15Source, language: 'tsx' },
    },
  },
}

/** Custom action icon and extra info */
export const CustomActionIconAndExtraInfo: Story = {
  name: "Custom action icon and extra info",
  render: () => <Demo16 />,
  parameters: {
    docs: {
      description: { story: "Dùng `showUploadList` để tuỳ biến icon thao tác và thông tin bổ sung của tệp." },
      source: { code: Demo16Source, language: 'tsx' },
    },
  },
}

/** Drag sorting of uploadList */
export const DragSortingOfUploadList: Story = {
  name: "Drag sorting of uploadList",
  render: () => <Demo17 />,
  parameters: {
    docs: {
      description: { story: "Dùng `itemRender`, ta có thể tích hợp upload với [dnd-kit](https://github.com/clauderic/dnd-kit) để kéo sắp xếp uploadList." },
      source: { code: Demo17Source, language: 'tsx' },
    },
  },
}

/** Crop image before uploading */
export const CropImageBeforeUploading: Story = {
  name: "Crop image before uploading",
  render: () => <Demo18 />,
  parameters: {
    docs: {
      description: { story: "Dùng @fabi/ui/img-crop để cắt ảnh trước khi tải lên." },
      source: { code: Demo18Source, language: 'tsx' },
    },
  },
}

/** Customize Progress Bar */
export const CustomizeProgressBar: Story = {
  name: "Customize Progress Bar",
  render: () => <Demo19 />,
  parameters: {
    docs: {
      description: { story: "Dùng `progress` để tuỳ biến thanh tiến trình." },
      source: { code: Demo19Source, language: 'tsx' },
    },
  },
}

/** Custom semantic dom styling */
export const CustomSemanticDomStyling: Story = {
  name: "Custom semantic dom styling",
  render: () => <Demo20 />,
  parameters: {
    docs: {
      description: { story: "Bạn có thể tuỳ biến style của [semantic dom](#semantic-dom) trong Upload bằng cách truyền object/hàm qua `classNames` và `styles`." },
      source: { code: Demo20Source, language: 'tsx' },
    },
  },
}
