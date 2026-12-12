// Design Tokens page: dark-mode. Third-party licences: NOTICE.md.
import { Markdown as DocMarkdown, Unstyled as DocUnstyled } from '@storybook/addon-docs/blocks'
import { useDocsLocale } from '../../../.storybook/locale'
import Example from '../Example'
import ColorPalettes from '../../docs-kit/theme/builtins/ColorPalettes'
import ColorPaletteToolDark from '../../docs-kit/theme/builtins/ColorPaletteToolDark'
import ColorStyle from '../../docs-kit/theme/common/Color/ColorStyle'

const css = ""

/** Page in the language of the Language toolbar (VN / EN). */
export default function DarkModePage() {
  const vi = useDocsLocale() === 'vi'
  return (
    <>
      {css && <style>{css}</style>}
      <ColorStyle />
      <h1 className="fabi-sb-page-title">{vi ? "Chế độ tối" : "Dark Mode"}</h1>
      <DocMarkdown>{vi ? "Chế độ tối (Dark mode) là giao diện trong đó toàn bộ thành phần UI được làm tối đi.\n\n## Khi nào dùng\n\n- Nên dùng chế độ tối khi bạn ở trong môi trường thiếu sáng vì nó giúp tránh mỏi mắt.\n- Chế độ tối rất phù hợp để làm nổi bật nội dung quan trọng\n  > Nó hoạt động tương tự như việc tắt đèn trong rạp chiếu phim.\n\n## Nguyên tắc thiết kế\n\n1. **Sự thoải mái khi đọc nội dung**\n\nTránh dùng màu hoặc nội dung có độ tương phản quá cao trong chế độ tối. Dùng liên tục sẽ gây mỏi mắt.\n\n2. **Sự nhất quán của thông tin**\n\nNội dung thông tin trong chế độ tối cần nhất quán với chế độ sáng, và quan hệ phân cấp ban đầu không được bị phá vỡ.\n\n## Màu sắc\n\nKhi áp dụng màu sắc, chúng tôi dựa trên 12 bộ swatch cơ bản và kết hợp thêm các quy tắc xử lý dài hơn để màu hoà trộn tốt hơn trên các nền màu môi trường khác nhau.\n\n### Bảng màu" : "Dark mode is a theme where all UI elements are darkened.\n\n## When to use\n\n- Dark mode is recommended when you are in a dark environment as it prevents eye strain.\n- Dark mode is great for highlighting important content\n  > It works similarly to turning off the lights in a movie theater.\n\n## Design Principles\n\n1. **Comfort of content**\n\nAvoid using highly contrasting colors or content in dark mode. Continuous use will bring fatigue.\n\n2. **Consistency of Information**\n\nThe information content in the dark mode needs to be consistent with the light mode, and the initialization hierarchical relationship should not be broken.\n\n## Color\n\nIn the application of colors, we are based on 12 sets of basic swatches and combine longer rule processing to make colors better blend under different environmental colors.\n\n### Color Palette"}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ColorPalettes dark={true} /></div></DocUnstyled>
      <DocMarkdown>{vi ? "### Công cụ tạo bảng màu\n\nNgoài ra, chúng tôi còn cung cấp một bộ công cụ để tạo bảng màu cho chế độ tối. Bạn cần chọn màu chủ đạo và màu nền của trang. Chúng tôi sẽ tạo một bảng màu chế độ tối cho bạn." : "### Color Palette Generator\n\nAdditionally, we also provide a set of tools for generating color palettes in dark colors. You need to select your primary color and the background color of the page. We will generate a dark mode color palette for you."}</DocMarkdown>
      <DocUnstyled><div className="fabi-sb-block"><ColorPaletteToolDark /></div></DocUnstyled>
    </>
  )
}
