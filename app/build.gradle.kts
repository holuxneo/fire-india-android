plugins {
    id("com.android.application")
}

android {
    namespace = "app.fireindia.planner"
    compileSdk = 34

    defaultConfig {
        applicationId = "app.fireindia.planner"
        minSdk = 26
        targetSdk = 34
        versionCode = 2
        versionName = "1.1.0"
    }
    buildTypes {
        release { isMinifyEnabled = false }
    }
    compileOptions {
        sourceCompatibility = JavaVersion.VERSION_17
        targetCompatibility = JavaVersion.VERSION_17
    }
}
