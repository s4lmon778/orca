import React from 'react'
import { Building2, Plus, Settings2, Trash2 } from 'lucide-react'
import { useShallow } from 'zustand/react/shallow'
import { Button } from '@/components/ui/button'
import { Tooltip, TooltipContent, TooltipTrigger } from '@/components/ui/tooltip'
import {
  ContextMenu,
  ContextMenuContent,
  ContextMenuItem,
  ContextMenuSeparator,
  ContextMenuTrigger
} from '@/components/ui/context-menu'
import { AgentTypeIcon } from '@/components/agent/icons/agent-type-icon'
import { WORKTREE_CARD_SURFACE_CLASS_NAME } from '@/components/sidebar/workspace-card/surface/worktree-card-surface'
import { SidebarSectionHeader } from '@/components/sidebar/SidebarSectionHeader'
import { cn } from '@/lib/class-names'
import { useAppStore } from '@/store/index'
import { useTranslate } from '@/i18n/use-translate'
import { deleteOfficeWithUndo } from './office-delete'
import type { Office } from '../../../../shared/offices/office-record'

export const OFFICE_SECTION_GROUP_KEY = 'office-section'

/** The sidebar's Office section, above Projects: each office opens its chat. */
export function SidebarOfficeSection(): React.JSX.Element {
  const t = useTranslate()
  const offices = useAppStore((s) => s.offices)
  const collapsed = useAppStore((s) => s.collapsedGroups.has(OFFICE_SECTION_GROUP_KEY))
  const toggleCollapsedGroup = useAppStore((s) => s.toggleCollapsedGroup)
  const setOfficeDialog = useAppStore((s) => s.setOfficeDialog)
  const newLabel = t('office.section.new', 'New office')
  const collapseLabel = collapsed
    ? t('office.section.expand', 'Expand Office')
    : t('office.section.collapse', 'Collapse Office')

  return (
    <div className="flex shrink-0 flex-col">
      <SidebarSectionHeader
        title={t('office.section.title', 'Office')}
        sectionId="office"
        fold={{
          collapsed,
          label: collapseLabel,
          onToggle: () => toggleCollapsedGroup(OFFICE_SECTION_GROUP_KEY),
          disabled: offices.length === 0
        }}
        actions={
          <Tooltip>
            <TooltipTrigger asChild>
              <Button
                type="button"
                variant="ghost"
                size="icon-xs"
                className="shrink-0"
                aria-label={newLabel}
                onClick={() => setOfficeDialog({ officeId: null })}
              >
                <Plus className="size-3" />
              </Button>
            </TooltipTrigger>
            <TooltipContent side="bottom" sideOffset={6}>
              {newLabel}
            </TooltipContent>
          </Tooltip>
        }
      />
      {collapsed ? null : offices.length === 0 ? (
        <button
          type="button"
          className="mx-2 flex h-7 items-center gap-2 rounded-md px-2 text-left text-xs text-muted-foreground hover:bg-worktree-sidebar-accent hover:text-foreground"
          onClick={() => setOfficeDialog({ officeId: null })}
        >
          <Building2 className="size-3.5" aria-hidden />
          {t('office.section.empty', 'Set up an office for your agents')}
        </button>
      ) : (
        <div className="flex flex-col gap-0.5 px-1" role="list">
          {offices.map((office) => (
            <SidebarOfficeRow key={office.id} office={office} />
          ))}
        </div>
      )}
    </div>
  )
}

function SidebarOfficeRow({ office }: { office: Office }): React.JSX.Element {
  const t = useTranslate()
  const { isActive, openOffice, setOfficeDialog } = useAppStore(
    useShallow((s) => ({
      isActive: s.activeView === 'office' && s.activeOfficeId === office.id,
      openOffice: s.openOffice,
      setOfficeDialog: s.setOfficeDialog
    }))
  )
  const members = office.members.filter((member) => member.enabled)
  const open = (): void => openOffice(office.id)
  return (
    <ContextMenu>
      <ContextMenuTrigger asChild>
        <div
          role="listitem"
          tabIndex={0}
          data-worktree-card-surface="true"
          data-worktree-card-active={isActive ? 'primary' : undefined}
          aria-current={isActive ? 'page' : undefined}
          className={cn(
            WORKTREE_CARD_SURFACE_CLASS_NAME,
            'flex cursor-pointer items-center gap-2 py-1.25 pr-2 pl-2',
            !isActive && 'worktree-sidebar-card-hover'
          )}
          onClick={open}
          onKeyDown={(event) => {
            if (event.key === 'Enter' || event.key === ' ') {
              event.preventDefault()
              open()
            }
          }}
        >
          <Building2 className="size-3.5 shrink-0 text-muted-foreground" aria-hidden />
          <span className="min-w-0 flex-1 truncate text-[13px] leading-5">{office.name}</span>
          <span className="flex shrink-0 items-center gap-0.5" aria-hidden>
            {members.slice(0, 4).map((member) => (
              <AgentTypeIcon key={member.agent} agentType={member.agent} size={11} />
            ))}
          </span>
        </div>
      </ContextMenuTrigger>
      <ContextMenuContent className="w-52">
        <ContextMenuItem onSelect={() => setOfficeDialog({ officeId: office.id })}>
          <Settings2 className="size-3.5" />
          {t('office.row.settings', 'Office Settings…')}
        </ContextMenuItem>
        <ContextMenuSeparator />
        <ContextMenuItem variant="destructive" onSelect={() => deleteOfficeWithUndo(office)}>
          <Trash2 className="size-3.5" />
          {t('office.row.delete', 'Delete Office')}
        </ContextMenuItem>
      </ContextMenuContent>
    </ContextMenu>
  )
}
