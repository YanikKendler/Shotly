import Config from "@/Config"
import Auth from "@/Auth"
import {errorNotification} from "@/service/NotificationService"

export default class PaymentService {
    static async manageSubscription() {
        //AI generated - use the centralized authorization header
        const authorization = Auth.getAuthorizationHeader()
        const res = await fetch(`${Config.backendURL}/stripe/create-portal-session`, {
            method: "GET",
            headers: {
                ...(authorization ? {"Authorization": authorization} : {})
            }
        })

        const data = await res.json();

        if (!res.ok) {
            errorNotification({
                message: data.message,
                title: "Could not redirect to billing portal",
                sub: "Please contact yanik@shotly.at." //TODO change to support@shotly.at
            })
            return
        }

        window.location.href = data.url
    }

    static async subscribeToPro() {
        //AI generated - use the centralized authorization header
        const authorization = Auth.getAuthorizationHeader()
        const res = await fetch(`${Config.backendURL}/stripe/create-checkout-session`, {
            method: "POST",
            headers: {
                "Content-Type": "application/json",
                "Accept": "application/json",
                ...(authorization ? {"Authorization": authorization} : {})
            },
            body: JSON.stringify({
                lookupKey: "shotly_pro_monthly"
            }),
        })

        const data = await res.json();

        if (!res.ok) {
            errorNotification({
                message: data.message,
                title: "Could not redirect to billing portal",
                sub: "Please contact yanik@shotly.at."
            })
            return
        }

        window.location.href = data.url
    }
}