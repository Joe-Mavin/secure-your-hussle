import { fireEvent, render } from '@testing-library/react-native';

import { AppButton } from './AppButton';

describe('AppButton', () => {
  it('invokes onPress when enabled', () => {
    const onPress = jest.fn();
    const screen = render(<AppButton label="Send" onPress={onPress} />);

    fireEvent.press(screen.getByText('Send'));

    expect(onPress).toHaveBeenCalledTimes(1);
  });

  it('does not invoke onPress when disabled', () => {
    const onPress = jest.fn();
    const screen = render(<AppButton disabled label="Send" onPress={onPress} />);

    fireEvent.press(screen.getByText('Send'));

    expect(onPress).not.toHaveBeenCalled();
  });
});

