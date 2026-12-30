/** vite环境变量 */
interface ImportMetaEnv {
    // #region CODE: 开发环境 & 生产环境 环境变量

    /** 组件目录 默认:components */
    readonly VITE_COMPONENT_DIR: string
    /** 页面目录 默认:pages */
    readonly VITE_PAGE_DIR: string
    /** `src`下 分包目录 默认:subPackages */
    readonly VITE_SUB_PACKAGE_DIR: string
    /** `VITE_SUB_PACKAGE_DIR`下 分包子目录集合 如果涉及多个子分包，用逗号分隔 默认:webview */
    readonly VITE_SUB_PACKAGE_CHILD_DIRS: string
    /** 启动页路径 默认:pages/launch */
    readonly VITE_LAUNCH_PATH: string
    /**
     * 是否使用启动页 默认:false
     * - 可以在小程序运行时控制首次显示的页面,使用时注意:
     * - 小程序首页变为`VITE_LAUNCH_PATH`,页面跳转逻辑将在`App.vue`中进行,可根据需求修改
     * - 小程序码路径示例: 目标页面为`a`页面,则路径应该为 `/pages/launch?targetPath=pages/a&test=1`,其中`test=1`会传递给`a`页面
     */
    readonly VITE_USE_LAUNCH_PAGE: string
    /** 登录页面的路径 默认:pages/login */
    readonly VITE_LOGIN_PATH: string
    /** 首页路径 默认:pages/home */
    readonly VITE_HOME_PATH: string
    /** wx小程序appid */
    readonly VITE_MP_WX_APPID: string
    /** 开发环境上传文件访问源（小程序开发版、体验版用到） 默认:https://app1-static.example.com */
    readonly VITE_DEV_UPLOADS_ORIGIN: string
    /** 生产环境上传文件访问源（小程序体验版、线上版用到） 默认:https://app1-static.example.com */
    readonly VITE_PROD_UPLOADS_ORIGIN: string
    /** 静态资源访问源 默认:空 示例: https://cdn.example.com */
    readonly VITE_ASSETS_ORIGIN: string
    /** 开发环境接口请求访问源（小程序开发版、体验版用到） 默认:http://xxx.com */
    readonly VITE_DEV_API_ORIGIN: string
    /** 生产环境接口请求访问源（小程序体验版、线上版用到） 默认:http://xxx.com */
    readonly VITE_PROD_API_ORIGIN: string
    /** 接口请求基础路径 默认:/test.aspx */
    readonly VITE_API_BASE_PATH: string
    /**
     * 用户 node 环境
     * - development: 开发环境
     * - production: 生产环境
     */
    readonly VITE_USER_NODE_ENV: "development" | "production"

    // #endregion
}

/** 扩展 ImportMeta 接口 */
interface ImportMeta {
    readonly env: ImportMetaEnv
}
