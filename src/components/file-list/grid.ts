import { cx } from '../../common';

const grid = (selecting: boolean) =>
  cx(
    'grid items-center gap-x-3 sm:grid-cols-[1.57142857rem_minmax(0,1fr)_8.57142857rem_6rem_7.42857143rem]',
    selecting ? 'grid-cols-[1.57142857rem_minmax(0,1fr)_auto]' : 'grid-cols-[minmax(0,1fr)_auto_2.57142857rem]',
  );

export { grid };
