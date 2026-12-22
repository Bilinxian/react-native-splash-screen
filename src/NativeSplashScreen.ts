import type {TurboModule} from 'react-native';
import {TurboModuleRegistry} from 'react-native';

export interface Spec extends TurboModule {
  /**
   * 打开启动屏
   */
  show(): void;

  /**
   * 关闭启动屏
   */
  hide(): void;
}

export default TurboModuleRegistry.getEnforcing<Spec>('SplashScreen');
