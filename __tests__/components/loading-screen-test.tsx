import LoadingScreen from '@/components/loading-screen';
import { render, screen } from '@testing-library/react-native';

describe('<LoadingScreen />', () => {
  it('Renders all the elements', async () => {
    await render(<LoadingScreen />, {});

    screen.getByLabelText('loading');
    screen.getByText('Loading...');
  });
});
