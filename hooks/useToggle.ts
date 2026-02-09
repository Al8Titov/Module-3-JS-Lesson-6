import { useReducer } from 'react';

type ToggleState<T> = {
  values: T[];
  index: number;
};

type ToggleAction<T> =
  | { type: 'toggle' }
  | { type: 'set'; payload: T };

function toggleReducer<T>(
  state: ToggleState<T>,
  action: ToggleAction<T>
): ToggleState<T> {
  switch (action.type) {
    case 'toggle': {
      const nextIndex = (state.index + 1) % state.values.length;
      return {
        ...state,
        index: nextIndex,
      };
    }

    case 'set': {
      const index = state.values.indexOf(action.payload);
      if (index === -1) return state;

      return {
        ...state,
        index,
      };
    }

    default:
      return state;
  }
}

export function useToggle<T>(
  values?: T[]
): [T, (value?: T) => void] {
  const initialValues =
    values ?? ([true, false] as unknown as T[]);

  const [state, dispatch] = useReducer(toggleReducer<T>, {
    values: initialValues,
    index: 0,
  });

  const toggle = (value?: T) => {
    if (value !== undefined) {
      dispatch({ type: 'set', payload: value });
    } else {
      dispatch({ type: 'toggle' });
    }
  };

  return [state.values[state.index], toggle];
}