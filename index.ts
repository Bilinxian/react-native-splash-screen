/**
 * SplashScreen
 * 启动屏
 * from：http://www.devio.org
 * Author:CrazyCodeBoy
 * GitHub:https://github.com/crazycodeboy
 * Email:crazycodeboy@gmail.com
 */
import NativeSplashScreen from './src/NativeSplashScreen';

const SplashScreen = {
  show(): void {
    NativeSplashScreen.show();
  },
  hide(): void {
    NativeSplashScreen.hide();
  },
};

export default SplashScreen;
