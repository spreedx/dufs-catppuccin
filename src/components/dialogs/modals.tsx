import { base_name, btn, cx, is_dir, top_level } from '../../common';
import { ConfirmDialog } from './confirm-dialog';
import { LoginDialog } from './login-dialog';
import { PromptDialog } from './prompt-dialog';
import type { ModalsPropsType } from '../../types';

const INVALID_NAME = /[/\\]|^\.\.?$/;

const name_error = (value: string, names: Set<string>, current?: string) => {
  if (INVALID_NAME.test(value)) return 'names cannot contain / or \\';
  return value !== current && names.has(value) ? 'An item with that name already exists' : null;
};

const Modals = ({ modal, names, is_search, on_close, on_login, on_delete, on_rename, on_create, on_discard, on_upload }: ModalsPropsType) => {
  if (!modal) return null;

  if (modal.kind === 'login') return <LoginDialog on_close={on_close} on_login={on_login} />;

  if (modal.kind === 'delete') {
    const [first] = modal.entries;
    const message =
      first && modal.entries.length === 1 ? (
        <>
          Permanently delete <span className="font-mono text-text">{base_name(first.name)}</span>
          {is_dir(first) && ' and everything inside it'}? This can't be undone.
        </>
      ) : (
        <>
          Permanently delete {modal.entries.length} items{modal.entries.some(is_dir) && ', including folders and their contents'}? This can't be undone.
        </>
      );
    return (
      <ConfirmDialog
        danger
        title={modal.entries.length === 1 ? 'Delete item' : `Delete ${modal.entries.length} items`}
        message={message}
        confirm_label="Delete"
        on_confirm={() => on_delete(modal.entries)}
        on_cancel={on_close}
      />
    );
  }

  if (modal.kind === 'rename') {
    const current = base_name(modal.entry.name);
    return (
      <PromptDialog
        title="Rename"
        label="New name"
        initial={current}
        submit_label="Rename"
        validate={value => name_error(value, is_search ? new Set() : names, current)}
        on_submit={value => on_rename(modal.entry, value)}
        on_cancel={on_close}
      />
    );
  }

  if (modal.kind === 'new') {
    const folder = modal.type === 'folder';
    return (
      <PromptDialog
        title={folder ? 'New folder' : 'New text file'}
        label={folder ? 'Folder name' : 'File name, e.g. notes.txt'}
        submit_label="Create"
        validate={value => name_error(value, names)}
        on_submit={value => on_create(modal.type, value)}
        on_cancel={on_close}
      />
    );
  }

  if (modal.kind === 'discard') {
    return (
      <ConfirmDialog
        danger
        title="Discard changes?"
        message="Your edits haven't been saved. Leaving now will lose them."
        confirm_label="Discard"
        on_confirm={() => on_discard(modal.action)}
        on_cancel={on_close}
      />
    );
  }

  const { conflicts, jobs, empty_dirs } = modal;
  const message =
    conflicts.length === 1 ? (
      <>
        <span className="font-mono text-text">{conflicts[0]}</span> already exists here.
      </>
    ) : (
      <>
        {conflicts.length} items already exist here:{' '}
        <span className="font-mono text-text">
          {conflicts.slice(0, 3).join(', ')}
          {conflicts.length > 3 && ` +${conflicts.length - 3} more`}
        </span>
      </>
    );
  const skip = () => {
    const existing = new Set(conflicts);
    on_upload(
      jobs.filter(job => !existing.has(top_level(job.path))),
      empty_dirs.filter(dir => !existing.has(top_level(dir))),
    );
  };
  return (
    <ConfirmDialog
      title="Replace existing items?"
      message={message}
      confirm_label="Replace"
      extra={
        <button className={cx(btn.outline, btn.text)} onClick={skip}>
          Skip
        </button>
      }
      on_confirm={() => on_upload(jobs, empty_dirs)}
      on_cancel={on_close}
    />
  );
};

export { Modals };
