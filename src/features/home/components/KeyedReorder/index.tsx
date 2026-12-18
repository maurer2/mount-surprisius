// oxlint-disable react/no-multi-comp
import { useEffect, useReducer, useState, useEffectEvent } from 'react';

import './styles.css';

type ToggleButtonProps = {
  isActive: boolean;
  onClick: () => void;
};

function ToggleButton({ isActive, onClick }: ToggleButtonProps) {
  return (
    <button type="button" aria-pressed={isActive} onClick={onClick} className="toggle-button">
      Swap order
    </button>
  );
}

type BoxProps = {
  name: string;
};

function Box({ name }: BoxProps) {
  const [id] = useState(() => Math.random().toString());

  const onUseEffectRan = useEffectEvent(() => {
    console.log(`${name}'s useEffect ran - id (${id})`);
  });

  useEffect(() => {
    onUseEffectRan();
  }, []);

  return (
    <div className="box">
      {name} - {id}
    </div>
  );
}

export function KeyedReorder() {
  const [isSwapped, toggleIsSwapped] = useReducer((state) => !state, false);

  return (
    <article className="keyed-reorder">
      <ToggleButton isActive={isSwapped} onClick={toggleIsSwapped} />

      <h3>Effects rerun on reorder even though no remounting occurs (fixed in React 19.3)</h3>
      <p>
        Before React 19.3, <em>useEffect</em> ran in StrictMode on every toggle for one of the
        components, even though the components were keyed. The components did not remount, as their
        ids stayed the same. React 19.3 fixed this. See{' '}
        <a href="https://github.com/react/react/issues/29585">issue on GitHub</a>.
      </p>
      {isSwapped ? (
        <>
          <Box key="box-b" name="Box B" />
          <Box key="box-a" name="Box A" />
        </>
      ) : (
        <>
          <Box key="box-a" name="Box A" />
          <Box key="box-b" name="Box B" />
        </>
      )}
    </article>
  );
}
