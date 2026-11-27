import dashlands from '../assets/projects/dashlands.png';
import flappyBird from '../assets/projects/flappy-bird.png';
import obstacleCourse from '../assets/projects/obstacle-course.png';
import trafficEscape from '../assets/projects/traffic-escape.png';

export const profile = {
  name: 'Aman Kumar Matta',
  intro: 'Game programmer working in Unity, C#, and C++.',
  about: 'I’ve worked on AR and VR projects. I’m interested in game input and performance, especially when the game relies on physical hardware.',
  availability: 'I’m open to game programming roles and collaborations.',
  github: 'https://github.com/rxyenv',
  linkedin: 'https://www.linkedin.com/in/amankumarmatta/',
};

export const portfolioMetadata = {
  title: 'My Portfolio',
  description: 'Aman Kumar Matta is a game programmer with experience in Unity, C#, C++, and AR/VR. His current project is TOMORO, a motion-controlled rehabilitation platform.',
};

export const tomoro = {
  name: 'TOMORO',
  status: 'In development',
  description: 'I program Unity games for rehabilitation in clinics and hospitals. The games use input from motion controllers and sensors.',
  futurePlans: 'We’re also exploring an Android version for home use.',
  architecture: [
    ['Game engine', 'Unity'],
    ['Motion input', 'Controllers & sensors'],
    ['Supporting systems', 'Rust services on NixOS'],
  ],
} as const;

export const projects = [
  { name: 'Dashlands', repository: 'https://github.com/rxyenv/Dashlands', preview: dashlands },
  { name: 'Flappy Bird', repository: 'https://github.com/rxyenv/Flappy-Bird', preview: flappyBird },
  { name: 'Obstacle Course', repository: 'https://github.com/rxyenv/Obstacle-Course', preview: obstacleCourse },
  { name: 'Traffic Escape', repository: 'https://github.com/rxyenv/Traffic-Escape', preview: trafficEscape },
];

export const skills = [
  ['Games', 'Unity, C#, C++'],
  ['Immersive', 'Augmented reality, virtual reality'],
  ['Systems', 'Rust, Linux, hardware integration'],
  ['Tools', 'Git'],
] as const;
