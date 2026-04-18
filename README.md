# Argument Cooler

> **Defuse. Reframe. Reconnect.**
> Before you send that message — *breathe*.

[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)](https://opensource.org/licenses/MIT)
![Tech: Vanilla JS](https://img.shields.io/badge/Tech-Vanilla_JS-f7df1e)
![AI: Anthropic Claude](https://img.shields.io/badge/AI-Anthropic_Claude-7b61ff)

**Argument Cooler** is a beautifully designed, AI-powered browser tool that takes both sides of a heated conflict and rewrites them using **Nonviolent Communication (NVC)** principles. It strips the heat while preserving the core feelings and needs of both parties.

**No backend. No accounts. No data storage.** Everything runs locally in your browser.

## Features

* **Dual-Side Input** – Capture both perspectives of any argument simultaneously.
* **Live Tone Detection** – Real-time heat scoring as you type, ranging from *Calm* to *Blazing*.
* **Mode Calibration** – Adjusts framing for Personal, Workplace, Family, Online, or Negotiation contexts.
* **Visual Temperature Bar** – A dynamic UI element showing emotional intensity.
* **AI Reframing** – Perspectives are rewritten in calm, assertive, and non-accusatory language.
* **Common Ground Detection** – Automatically identifies underlying shared goals.
* **Local Session History** – Save and revisit past de-escalations stored safely in your browser.
* **Zero Tracking** – No analytics, no cookies, and no data ever leaves your machine.

## Tech Stack

* **Frontend:** Vanilla JavaScript (ES6+), HTML5, CSS3.
* **AI Engine:** Anthropic Claude API for reframing and analysis.

## Getting Started

To ensure all features (like local history and API calls) function correctly, it is recommended to run the project through a local server.

1.  **Clone the repository:**
    ```bash
    git clone [https://github.com/TanishkaDighe29/argument-cooler.git](https://github.com/TanishkaDighe29/argument-cooler.git)
    cd argument-cooler
    ```

2.  **Start a local server:**
    Run the following command in your terminal:
    ```bash
    python3 -m http.server 8080
    ```

3.  **View the app:**
    Open your browser and navigate to:
    [http://localhost:8080](http://localhost:8080)

## How It Works

1.  **Select Context:** Choose the relationship type to set the tone.
2.  **Input Perspectives:** Type the original "hot" messages for both sides.
3.  **Analyze & Cool:** The tool identifies "Hot Words" and provides a heat score.
4.  **Review Results:** Receive a communication bridge and reframed text focusing on needs rather than blame.

## License

Distributed under the MIT License.