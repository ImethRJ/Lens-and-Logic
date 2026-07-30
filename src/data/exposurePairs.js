export const EXPOSURE_PAIRS = {
  aperture: {
    title: "Aperture (f-stop) — Background Blur vs Scene Depth",
    description: "Aperture controls the size of the lens opening. A wide opening (small number like f/1.4) lets in maximum light and creates a dreamy blurred background (bokeh). A narrow opening (large number like f/16) keeps everything from front to back sharp.",
    steps: [
      {
        fStop: "f/1.4",
        name: "Ultra-Wide Aperture",
        bokehRating: "Maximum Bokeh Blur",
        lightLevel: "Highest Light Intake",
        imageUrl: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=1000&q=80",
        caption: "Subject stands out dramatically against a buttery blurred background. Ideal for portraits & night shots.",
        plainEnglishEffect: "Dreamy Blurred Background (Shallow Depth of Field)"
      },
      {
        fStop: "f/4.0",
        name: "Medium Aperture",
        bokehRating: "Moderate Soft Background",
        lightLevel: "Balanced Light Intake",
        imageUrl: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=1000&q=80",
        caption: "Subject is razor sharp while background context is gently softened. Great for street & environmental portraits.",
        plainEnglishEffect: "Gentle Background Softening"
      },
      {
        fStop: "f/16",
        name: "Narrow Aperture",
        bokehRating: "Zero Blur (Deep Focus)",
        lightLevel: "Lower Light Intake",
        imageUrl: "https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=1000&q=80",
        caption: "Foreground rocks, middle lake, and distant mountains are ALL in crisp focus. Ideal for landscapes.",
        plainEnglishEffect: "Everything in Sharp Focus (Deep Depth of Field)"
      }
    ]
  },
  shutterSpeed: {
    title: "Shutter Speed — Freeze Motion vs Motion Blur",
    description: "Shutter Speed controls how long the camera sensor is exposed to light. A ultra-fast shutter (1/4000s) freezes fast action like water splashes or running animals. A slow shutter (1/2s or slower) creates silky smooth waterfalls or light trails.",
    steps: [
      {
        speed: "1/4000s",
        name: "Ultra-Fast Freeze Shutter",
        motionRating: "100% Frozen Action",
        imageUrl: "https://images.unsplash.com/photo-1518611012118-696072aa579a?auto=format&fit=crop&w=1000&q=80",
        caption: "Every single drop of splashing water and mid-air athlete action is frozen solid in time.",
        plainEnglishEffect: "Freezes Fast Action Solid"
      },
      {
        speed: "1/250s",
        name: "Standard Action Shutter",
        motionRating: "Crisp Everyday Motion",
        imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80",
        caption: "Ideal for walking people, flying birds, and street snapshots without hand-shake blur.",
        plainEnglishEffect: "Standard Sharp Snapshot"
      },
      {
        speed: "1/2s",
        name: "Slow Long-Exposure Shutter",
        motionRating: "Silky Motion Blur Trails",
        imageUrl: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1000&q=80",
        caption: "Ocean waves blur into misty clouds and traffic headlights turn into glowing light streams. (Requires tripod!)",
        plainEnglishEffect: "Creates Silky Motion Blur & Light Trails"
      }
    ]
  },
  iso: {
    title: "ISO Sensitivity — Low-Light Light Boost vs Image Grain",
    description: "ISO measures how sensitive the camera sensor is to light. ISO 100 gives clean, noise-free images in bright sunlight. Raising ISO to 6400 or 12800 brightens dark night scenes, but introduces digital grain/noise.",
    steps: [
      {
        isoValue: "ISO 100",
        name: "Clean Base ISO",
        noiseRating: "0% Grain / Crystal Clear",
        imageUrl: "https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?auto=format&fit=crop&w=1000&q=80",
        caption: "Pure, noise-free colors and maximum dynamic range. Perfect for outdoor daylight shooting.",
        plainEnglishEffect: "Cleanest Colors & Maximum Detail (Daylight)"
      },
      {
        isoValue: "ISO 1600",
        name: "Indoor / Shadow ISO",
        noiseRating: "Subtle Micro-Grain",
        imageUrl: "https://images.unsplash.com/photo-1514525253161-7a46d19cd819?auto=format&fit=crop&w=1000&q=80",
        caption: "Slightly boosted sensor brightness for indoor cafes, shade, or overcast days.",
        plainEnglishEffect: "Great Indoor & Evening Balance"
      },
      {
        isoValue: "ISO 6400+",
        name: "Extreme Low-Light ISO",
        noiseRating: "Visible Digital Grain",
        imageUrl: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1000&q=80",
        caption: "Allows you to capture dark night streets without flash, with some vintage digital texture/grain.",
        plainEnglishEffect: "Brightens Dark Night Scenes (Adds Grain)"
      }
    ]
  }
};
