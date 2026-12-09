import { StyleSheet } from 'react-native';

// Kept in separate file, to avoid name collision with Symbol element
export function resolve<T>(styleProp: unknown, cleanedProps: T) {
  if (styleProp) {
    return StyleSheet
      ? [styleProp, cleanedProps]
      : // Compatibility for arrays of styles in plain react web
      (styleProp as Iterable<T>)[Symbol.iterator]
      ? Object.assign({}, ...(styleProp as Iterable<T>), cleanedProps)
      : Object.assign({}, styleProp, cleanedProps);
  } else {
    return cleanedProps;
  }
}
