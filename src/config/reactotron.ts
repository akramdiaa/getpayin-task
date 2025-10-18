import Reactotron from 'reactotron-react-native';
import { reactotronRedux } from 'reactotron-redux';

if (__DEV__) {
  const tron = Reactotron.configure({
    name: 'GetPayIn Store',
  })
    .useReactNative({
      networking: {
        ignoreUrls: /symbolicate/,
      },
    })
    .use(reactotronRedux())
    .connect();

  // Clear the Reactotron console on load
  tron.clear!();

  console.log('🚀 Reactotron Configured');
}

export default Reactotron;
