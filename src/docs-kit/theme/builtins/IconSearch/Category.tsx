import * as React from 'react';
import { App } from 'antd';
import { createStaticStyles } from 'antd-style';
import { useIntl } from '../../../intl';

import { useUiText } from '../../../hooks/useLocale';

import CopyableIcon from './CopyableIcon';
import type { CategoriesKeys } from './fields';
import type { ThemeType } from './IconSearch';

const styles = createStaticStyles(({ css, cssVar }) => ({
  anticonsList: css`
    margin: ${cssVar.margin} 0;
    overflow: hidden;
    direction: ltr;
    list-style: none;
    display: grid;
    grid-gap: ${cssVar.margin};
    grid-template-columns: repeat(6, minmax(0, 1fr));
    padding: 0;
  `,
  copiedCode: css`
    padding: 0 ${cssVar.paddingXXS};
    font-size: ${cssVar.fontSizeSM};
    background-color: ${cssVar.colorBgLayout};
    border-radius: ${cssVar.borderRadiusXS};
  `,
}));

interface CategoryProps {
  title: CategoriesKeys;
  icons: string[];
  theme: ThemeType;
  newIcons: ReadonlyArray<string> | string[];
  newIconVersion: string;
}

const Category: React.FC<CategoryProps> = (props) => {
  const { message } = App.useApp();
  const { icons, title, newIcons, newIconVersion, theme } = props;
  const intl = useIntl();
  const t = useUiText();
  const [justCopied, setJustCopied] = React.useState<string | null>(null);
  const copyIdRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);
  const onCopied = React.useCallback(
    (type: string, text: string) => {
      // the code sits where {code} is in the sentence of the docs language
      const [before, after] = t('{code} copied 🎉').split('{code}');
      message.success(
        <span>
          {before}
          <code className={styles.copiedCode}>{text}</code>
          {after}
        </span>,
      );
      setJustCopied(type);
      copyIdRef.current = setTimeout(() => {
        setJustCopied(null);
      }, 2000);
    },
    [message, styles.copiedCode, t],
  );
  React.useEffect(
    () => () => {
      if (copyIdRef.current) {
        clearTimeout(copyIdRef.current);
      }
    },
    [],
  );
  return (
    <div>
      <h3>{intl.formatMessage({ id: `app.docs.components.icon.category.${title}` })}</h3>
      <ul className={styles.anticonsList}>
        {icons.map((name) => (
          <CopyableIcon
            key={name}
            name={name}
            theme={theme}
            isNew={newIcons.includes(name)}
            newIconVersion={newIconVersion}
            justCopied={justCopied}
            onCopied={onCopied}
          />
        ))}
      </ul>
    </div>
  );
};

export default Category;
