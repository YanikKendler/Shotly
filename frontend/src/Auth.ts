import auth0, {Auth0DecodedHash, Auth0ParseHashError, WebAuth} from 'auth0-js';
import Config from "@/Config"
import {errorNotification} from "@/service/NotificationService"
import Analytics from "@/service/Analytics"
import {wuConstants, wuGeneral} from "@yanikkendler/web-utils/dist"

export interface AuthUser {
    email: string;
    sub: string;
    isSocial?: boolean;
}

interface CustomAuthResult extends Auth0DecodedHash {
    appState?: {
        targetUrl?: string;
    };
}

class Auth {
    private auth0: WebAuth
    //AI generated - use null instead of a magic "no-token" string to represent a missing token
    private idToken: string | null = null
    private authUser: AuthUser | null = null
    private expiresAt: number = 0
    //AI generated - subscribers are notified when the in-memory auth state changes (e.g. after silent auth)
    private listeners = new Set<() => void>()
    //AI generated - dedupes concurrent silent auth attempts
    private silentAuthPromise: Promise<boolean> | null = null

    constructor() {
        this.auth0 = new auth0.WebAuth({
            domain: 'login.shotly.at',
            clientID: '4FPKDtlCQjAToOwAEiG6ZrL0eW2UXlx4',
            responseType: 'id_token token',
            redirectUri: Config.frontendURL + '/callback',
            audience: 'https://dev-pvlm4i5qpteni14h.us.auth0.com/api/v2/',
            scope: 'openid profile email',
            overrides: {
                __tenant: "dev-pvlm4i5qpteni14h",
                __token_issuer: 'https://login.shotly.at/'
            },
        })

        this.login = this.login.bind(this)
        this.logout = this.logout.bind(this)
        this.handleAuthentication = this.handleAuthentication.bind(this)
        this.isAuthenticated = this.isAuthenticated.bind(this)
        this.silentAuth = this.silentAuth.bind(this)
        this.subscribe = this.subscribe.bind(this)
    }

    login(returnTo?: string) {
        if(returnTo)
            sessionStorage.setItem(Config.localStorageKey.returnToUrl, returnTo)

        this.auth0.authorize()
    }

    register() {
        this.auth0.authorize({
            screen_hint: "signup"
        });
    }

    logout() {
        localStorage.setItem(Config.localStorageKey.isLoggedIn, JSON.stringify(false));
        this.clearIdTokenCookie()
        //AI generated - clear in-memory auth state and notify subscribers
        this.idToken = null
        this.authUser = null
        this.expiresAt = 0
        this.notifyListeners()
        this.auth0.logout({
            returnTo: Config.frontendURL,
        });
    }

    getIdToken(): string | null {
        return this.idToken
    }

    //AI generated
    getAuthorizationHeader(): string | undefined {
        return this.idToken ? `Bearer ${this.idToken}` : undefined
    }

    //AI generated
    isAuthReady(): boolean {
        return this.idToken !== null
    }

    //AI generated
    subscribe(listener: () => void): () => void {
        this.listeners.add(listener)
        return () => {
            this.listeners.delete(listener)
        }
    }

    //AI generated
    private notifyListeners() {
        this.listeners.forEach(listener => listener())
    }

    getUser() {
        return this.authUser
    }

    handleAuthentication() {
        return new Promise<string>((resolve, reject) => {
            this.auth0.parseHash({ hash: window.location.hash }, (error: Auth0ParseHashError | null, authResult: CustomAuthResult | null) => {
                if (error) {
                    console.error(error)
                    errorNotification({
                        title: "Authentication failed",
                        sub: "Please reload the page and log in again."
                    })
                    reject(error)
                }

                if(!authResult) {
                    errorNotification({
                        title: "Authentication failed",
                        sub: "Please reload the page and log in again."
                    })
                    return reject("authResult is null")
                }

                this.setSession(authResult)

                if(!authResult.accessToken) {
                    errorNotification({
                        title: "Authentication failed",
                        sub: "Please reload the page and log in again."
                    })
                    return reject("missing accessToken")
                }

                localStorage.setItem(Config.localStorageKey.hasLoggedInBefore, JSON.stringify(true))

                this.auth0.client.userInfo(authResult.accessToken, (err, user) => {
                    resolve(authResult.appState?.targetUrl || '/dashboard');
                })
            })
        })
    }

    setSession(authResult: Auth0DecodedHash) {
        if(!authResult || !authResult.idToken || !authResult.expiresIn) {
            console.error("missing id token")
            errorNotification({
                title: "Authentication failed",
                sub: "Please reload the page and log in again."
            })
            return
        }

        this.idToken = authResult.idToken;

        this.expiresAt = (authResult.expiresIn * 1000) + Date.now();

        this.setIdTokenCookie(authResult.idToken, authResult.expiresIn)

        if(!authResult.idTokenPayload.sub || !authResult.idTokenPayload.email || !authResult.idTokenPayload.name){
            console.error("missing data in id token payload")
            errorNotification({
                title: "Authentication failed",
                sub: "Please reload the page and log in again."
            })
            return
        }

        this.authUser = {
            email: authResult.idTokenPayload.email,
            sub: authResult.idTokenPayload.sub,
            isSocial: authResult.idTokenPayload.sub.startsWith("google-oauth2|")
        }

        localStorage.setItem(Config.localStorageKey.isLoggedIn, JSON.stringify(true))
        //AI generated - notify subscribers so reactive consumers (e.g. useAuthReady) update
        this.notifyListeners()
    }

    //AI generated
    // Mirror the ID token into a strictly necessary first-party auth cookie so the server (Server Components/actions) can authenticate GraphQL requests; localStorage remains the client-side source of truth.
    private setIdTokenCookie(token: string, expiresIn: number) {
        const secure = typeof window !== 'undefined' && window.location.protocol === 'https:' ? '; Secure' : ''
        document.cookie = `${Config.cookieKey.idToken}=${encodeURIComponent(token)}; path=/; max-age=${expiresIn}; SameSite=Lax${secure}`
    }

    //AI generated
    private clearIdTokenCookie() {
        document.cookie = `${Config.cookieKey.idToken}=; path=/; max-age=0; SameSite=Lax`
    }

    async silentAuth(): Promise<boolean> {
        if (!this.isAuthenticated()) {
            return false
        }

        const buffer = wuConstants.Time.msPerMinute * 30
        if (this.idToken !== null && Date.now() < (this.expiresAt - buffer)) {
            return false
        }

        //AI generated - dedupe concurrent silent auth so callers can share the in-flight refresh
        if (this.silentAuthPromise) {
            return this.silentAuthPromise
        }

        this.silentAuthPromise = new Promise<boolean>((resolve, reject) => {
            this.auth0.checkSession({}, (err, authResult) => {
                if (err) {
                    localStorage.setItem(Config.localStorageKey.isLoggedIn, "false")
                    return reject(err)
                }
                this.setSession(authResult)
                resolve(true)
            })
        }).finally(() => {
            this.silentAuthPromise = null
        })

        return this.silentAuthPromise
    }

    //AI generated - resolves once a token is available for authenticated requests, triggering silent auth if needed
    async waitForAuth(): Promise<void> {
        if (this.idToken || !this.isAuthenticated()) {
            return
        }

        try {
            await this.silentAuth()
        } catch (err) {
            console.error("Silent auth error:", err)
        }
    }

    isAuthenticated() {
        return JSON.parse(localStorage.getItem(Config.localStorageKey.isLoggedIn) || "false");
    }

    hasLoggedInBefore() {
        const LSBoolean = JSON.parse(localStorage.getItem(Config.localStorageKey.hasLoggedInBefore)  || "false")
        const isLoggedInExists = localStorage.getItem(Config.localStorageKey.isLoggedIn) != null
        return LSBoolean || isLoggedInExists;
    }
}

const auth = new Auth();

export default auth;
