import json
import os
import time
import urllib.request
import urllib.error

HEALTH_URL = os.getenv(
    "HEALTH_URL",
    "http://localhost:8080/actuator/health"
)
TELEGRAM_BOT_TOKEN = os.getenv("TELEGRAM_BOT_TOKEN")
TELEGRAM_CHAT_ID = os.getenv("TELEGRAM_CHAT_ID")

CHECK_INTERVAL = 30
FAILURE_THRESHOLD = 3


def send_telegram(message):
    if not TELEGRAM_BOT_TOKEN or not TELEGRAM_CHAT_ID:
        print("Telegram credentials are not configured.")
        return

    url = f"https://api.telegram.org/bot{TELEGRAM_BOT_TOKEN}/sendMessage"
    payload = json.dumps({
        "chat_id": TELEGRAM_CHAT_ID,
        "text": message
    }).encode("utf-8")

    request = urllib.request.Request(
        url,
        data=payload,
        headers={"Content-Type": "application/json"}
    )

    try:
        with urllib.request.urlopen(request, timeout=10) as response:
            print("Telegram notification sent.")
    except Exception as error:
        print(f"Telegram notification failed: {error}")


def check_health():
    request = urllib.request.Request(HEALTH_URL)

    try:
        with urllib.request.urlopen(request, timeout=10) as response:
            data = json.loads(response.read().decode("utf-8"))
            return response.status == 200 and data.get("status") == "UP"
    except (urllib.error.URLError, TimeoutError, ValueError, OSError):
        return False


def main():
    failures = 0
    alert_sent = False

    print(f"Monitoring: {HEALTH_URL}")
    print(f"Checking every {CHECK_INTERVAL} seconds.")

    while True:
        healthy = check_health()

        if healthy:
            print("Backend health: UP")
            failures = 0

            if alert_sent:
                send_telegram("✅ StayNest backend has recovered.")
                alert_sent = False

        else:
            failures += 1
            print(f"Backend health: DOWN ({failures}/{FAILURE_THRESHOLD})")

            if failures >= FAILURE_THRESHOLD and not alert_sent:
                send_telegram(
                    "🚨 ALERT: StayNest backend is DOWN. "
                    "Health check failed 3 consecutive times."
                )
                alert_sent = True

        time.sleep(CHECK_INTERVAL)


if __name__ == "__main__":
    main()
