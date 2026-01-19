import { type FC, useState } from "react";
import SidebarMenuList from "./SidebarMenuList";
import type { SidebarMenuProps } from "./SidebarMenu.types";
import css from "./SidebarMenu.module.css";

const SidebarMenu: FC<SidebarMenuProps> = ({
  isOpen,
  items,
  onClose,
  title = "Menu",
  width = 320,
  defaultExpandedIds = [],
  keepMounted = true,
  peek = 0,
}) => {
  const [expandedIds, setExpandedIds] = useState(defaultExpandedIds);

  const toggleExpand = (id: string) => {
    setExpandedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  if (!keepMounted && !isOpen) return null;

  return (
    <div className={css.overlay} data-open={isOpen} onClick={onClose} aria-hidden={!isOpen}>
      <aside
        className={css.sidebar}
        data-open={isOpen}
        onClick={(event) => event.stopPropagation()}
        style={{ width, ["--peek" as string]: `${peek}px` }}
        role="dialog"
        aria-modal="true"
        aria-label={title}
      >
        <header className={css.header}>
          <h2 className={css.title}>{title}</h2>
          <button
            type="button"
            className={css.closeButton}
            onClick={onClose}
            aria-label="Close sidebar"
          >
            ×
          </button>
        </header>
        <nav className={css.content}>
          <SidebarMenuList items={items} expandedIds={expandedIds} onToggleExpand={toggleExpand} />
        </nav>
      </aside>
    </div>
  );
};

export default SidebarMenu;
