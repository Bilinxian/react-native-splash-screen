package org.devio.rn.splashscreen;

import com.facebook.react.bridge.ReactApplicationContext;

/**
 * SplashScreen
 * 启动屏
 * from：http://www.devio.org
 * Author:CrazyCodeBoy
 * GitHub:https://github.com/crazycodeboy
 * Email:crazycodeboy@gmail.com
 */
public class SplashScreenModule extends NativeSplashScreenSpec {
    public SplashScreenModule(ReactApplicationContext reactContext) {
        super(reactContext);
    }

    /**
     * 打开启动屏
     */
    @Override
    public void show() {
        SplashScreen.show(getCurrentActivity());
    }

    /**
     * 关闭启动屏
     */
    @Override
    public void hide() {
        SplashScreen.hide(getCurrentActivity());
    }
}
