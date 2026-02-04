import React from 'react';
import { StepData } from './types';

export const STEPS: StepData[] = [
  {
    id: 1,
    title: "Log into Google AI Studio",
    description: "First, log into Google AI Studio. Note: You will need a personal Google account to proceed.",
    image: "/images/1 - Home Page.png",
    buttonLabel: "Open Google AI Studio",
    buttonAction: () => window.open('https://aistudio.google.com/', '_blank'),
    isExternalLink: true,
  },
  {
    id: 2,
    title: "Navigate to API Keys",
    description: "On the left-hand panel, click on Dashboard > API keys. By default, there should already be an API key listed. If you don't see one, click 'Create API key' in the top right corner.",
    image: "/images/2 - API Keys.png",
  },
  {
    id: 3,
    title: "Copy Your API Key",
    description: "Click on the key name (it will look like a string of random characters, e.g., ...a@DSDJ). A popup will appear where you can easily copy your API key.",
    image: "/images/3 - API Key Details.png",
  }
];

export const FAQ_ITEMS = [
  {
    question: "Why do I need this?",
    answer: "Think of this app as a car. The API Key is the gasoline. Google provides the gas (the AI intelligence), but you need to go to their station to get a tank of it so this car can drive!"
  },
  {
    question: "Is it free?",
    answer: "Yes! Google gives out a generous amount of 'free fuel' (credits) every day for personal use."
  },
  {
    question: "Is it safe?",
    answer: "As long as you keep your key secret (like a password), it is perfectly safe."
  }
];
