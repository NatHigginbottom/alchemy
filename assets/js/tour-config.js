var tourConfig = {
  "default": {
    "firstScene": "scene1",
    "sceneFadeDuration": 1000,
    "autoLoad": true,
    "compass": false
  },
  "scenes": {
    "scene1": {
      "title": "Empty Church",
      "type": "equirectangular",
      "panorama": "../assets/images/tour/scene-1.jpg",
      "hotSpots": [
        {
          "pitch": 0,
          "yaw": 356.59,
          "type": "scene",
          "text": "Foyer",
          "sceneId": "scene2"
        },
        {
          "pitch": -4.05,
          "yaw": 217.86,
          "type": "scene",
          "text": "Church Left",
          "sceneId": "scene3"
        },
        {
          "pitch": -1.73,
          "yaw": 137.09,
          "type": "scene",
          "text": "Church Right",
          "sceneId": "scene4"
        }
      ]
    },
    "scene2": {
      "title": "Foyer",
      "type": "equirectangular",
      "panorama": "../assets/images/tour/scene-2.jpg",
      "hotSpots": [
        {
          "pitch": -3.75,
          "yaw": 221.98,
          "type": "scene",
          "text": "Church Left",
          "sceneId": "scene3"
        },
        {
          "pitch": -2.08,
          "yaw": 140.13,
          "type": "scene",
          "text": "Church Right",
          "sceneId": "scene4"
        },
        {
          "pitch": -12.33,
          "yaw": 87.05,
          "type": "info",
          "text": "Resonate",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/resonate.jpg",
            "caption": "Resonate, 150cm x 120cm, oil and gold leaf on linen"
          }
        },
        {
          "pitch": -3.33,
          "yaw": 71.69,
          "type": "info",
          "text": "Through Sea",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-slate/slate-08-full.jpg",
            "caption": "Through sea, through stone, the Earth laughs— even sand ripples."
          }
        },
        {
          "pitch": -10.12,
          "yaw": 45.4,
          "type": "info",
          "text": "Wind Enters",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-slate/slate-10-full.jpg",
            "caption": "Wind enters through a window. Sun streaked grains gather on wood and broken glass."
          }
        },
        {
          "pitch": -4.15,
          "yaw": 29.09,
          "type": "info",
          "text": "Genesis",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/genesis.jpg",
            "caption": "Genesis, 150cm x 120cm, oil, pigment, acrylic binder and marble dust on canvas"
          }
        },
        {
          "pitch": -1.98,
          "yaw": 0.46,
          "type": "info",
          "text": "Black peat",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-slate/slate-16-full.jpg",
            "caption": "black peat, soft darkness — white limestone, bright solitude."
          }
        },
        {
          "pitch": -5.56,
          "yaw": 334.49,
          "type": "info",
          "text": "Origin",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/origin.jpg",
            "caption": "Origin, 150cm x 120cm, oil, pigment, acrylic binder and marble dust on canvas"
          }
        },
        {
          "pitch": -12.73,
          "yaw": 315.81,
          "type": "info",
          "text": "Sacred",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-slate/slate-12-full.jpg",
            "caption": "The sacred has a rough surface."
          }
        },
        {
          "pitch": -4.37,
          "yaw": 290.25,
          "type": "info",
          "text": "Sign",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-slate/slate-22-full.jpg",
            "caption": "If you were looking for a sign, here it is."
          }
        },
        {
          "pitch": -17.39,
          "yaw": 273.46,
          "type": "info",
          "text": "Crucible",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/crucible.jpg",
            "caption": "Crucible, 150cm x 120cm, oil and gold leaf on linen"
          }
        },
        {
          "pitch": -22.27,
          "yaw": 238.6,
          "type": "info",
          "text": "Salt",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/rock-salt.jpg",
            "caption": "Rock Salt, 90cm x 25cm x 25cm, acrylic binder, pigment and bone char on canvas"
          }
        },
        {
          "pitch": -5.18,
          "yaw": 182.86,
          "type": "info",
          "text": "Place",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/place.jpg",
            "caption": "Rebecca Styles and Heather Mackay Young at Baile na Cille Church"
          }
        },
        {
          "pitch": -18.78,
          "yaw": 124.01,
          "type": "info",
          "text": "Rock",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/rock-salt.jpg",
            "caption": "Rock Salt, 90cm x 25cm x 25cm, acrylic binder, pigment and bone char on canvas"
          }
        }
      ]
    },
    "scene3": {
      "title": "Church Left",
      "type": "equirectangular",
      "panorama": "../assets/images/tour/scene-3.jpg",
      "hotSpots": [
        {
          "pitch": -2.16,
          "yaw": 47.81,
          "type": "scene",
          "text": "Foyer",
          "sceneId": "scene2"
        },
        {
          "pitch": -3.78,
          "yaw": 91.98,
          "type": "scene",
          "text": "Church Right",
          "sceneId": "scene4"
        },
        {
          "pitch": -13.77,
          "yaw": 233.19,
          "type": "info",
          "text": "Alchemy",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "audio",
            "src": "../assets/audio/alchemy.mp3",
            "caption": "Alchemy \u2014 read by Heather Mackay Young"
          }
        },
        {
          "pitch": -18.94,
          "yaw": 264.88,
          "type": "info",
          "text": "Ram",
          "cssClass": "tour-label-hotspot"
        },
        {
          "pitch": -15.55,
          "yaw": 290.0,
          "type": "info",
          "text": "surface",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-slate/slate-12-full.jpg",
            "caption": "The sacred has a rough surface."
          }
        },
        {
          "pitch": -14.75,
          "yaw": 302.35,
          "type": "info",
          "text": "Enchanted",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/enchanted.jpg",
            "caption": "Enchanted, 150cm x 120cm, pigment, acrylic binder, gold leaf and oil on canvas"
          }
        },
        {
          "pitch": -5.81,
          "yaw": 319.54,
          "type": "info",
          "text": "cup",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-slate/slate-04-full.jpg",
            "caption": "She fills her cup with oil, with wine, whatever makes her transcend."
          }
        },
        {
          "pitch": -15.34,
          "yaw": 355.7,
          "type": "info",
          "text": "Aura",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/aura.jpg",
            "caption": "Aura, 120cm x 150cm, oil and gold leaf on linen"
          }
        },
        {
          "pitch": -17.03,
          "yaw": 20.96,
          "type": "info",
          "text": "landscape",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/landscape.png",
            "caption": "Landscape"
          }
        },
        {
          "pitch": -8.54,
          "yaw": 112.31,
          "type": "info",
          "text": "table",
          "cssClass": "tour-label-hotspot"
        },
        {
          "pitch": -11.44,
          "yaw": 40.26,
          "type": "info",
          "text": "Edge",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "audio",
            "src": "../assets/audio/on-the-edge.mp3",
            "caption": "On The Edge \u2014 read by Heather Mackay Young"
          }
        }
      ]
    },
    "scene4": {
      "title": "Church Right",
      "type": "equirectangular",
      "panorama": "../assets/images/tour/scene-4.jpg",
      "hotSpots": [
        {
          "pitch": -4.92,
          "yaw": 313.56,
          "type": "scene",
          "text": "Foyer",
          "sceneId": "scene2"
        },
        {
          "pitch": -2.29,
          "yaw": 273.74,
          "type": "scene",
          "text": "Church Left",
          "sceneId": "scene3"
        },
        {
          "pitch": -17.97,
          "yaw": 99.47,
          "type": "info",
          "text": "Stag",
          "cssClass": "tour-label-hotspot"
        },
        {
          "pitch": -13.61,
          "yaw": 59.88,
          "type": "info",
          "text": "Enchanted 2",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/enchanted-2.jpg",
            "caption": "Enchanted all over again, 150cm x 120cm, pigment, acrylic binder, gold leaf and oil on canvas"
          }
        },
        {
          "pitch": -20.49,
          "yaw": 69.58,
          "type": "info",
          "text": "Sky",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-wood/wood-08-full.jpg",
            "caption": "Be the sky. The ocean."
          }
        },
        {
          "pitch": -6.7,
          "yaw": 127.55,
          "type": "info",
          "text": "try",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-linen/linen-06-full.jpg",
            "caption": "Let's not try to make this church more beautiful than it is."
          }
        },
        {
          "pitch": -16.58,
          "yaw": 181.81,
          "type": "info",
          "text": "Bones",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-places/places-34-full.jpg",
            "caption": "Bone labyrinth, 243cm x 242cm x 2cm, bone on board"
          }
        },
        {
          "pitch": -9.72,
          "yaw": 198.74,
          "type": "info",
          "text": "beside",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-slate/slate-24-full.jpg",
            "caption": "beside me, beneath me"
          }
        },
        {
          "pitch": -3.36,
          "yaw": 140.51,
          "type": "info",
          "text": "Burnt",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-linen/linen-08-full.jpg",
            "caption": "Burnt sienna, bone black — a flash of gold."
          }
        },
        {
          "pitch": -7.03,
          "yaw": 321.75,
          "type": "info",
          "text": "shingle",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-letterpress/letterpress-06-full.jpg",
            "caption": "The Grind — sort shingle and stone, be pestle and mortar."
          }
        },
        {
          "pitch": -6.22,
          "yaw": 347.68,
          "type": "info",
          "text": "invisible",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-slate/slate-20-full.jpg",
            "caption": "We are all trying to get close— trying to touch the invisible."
          }
        },
        {
          "pitch": -14.99,
          "yaw": 7.61,
          "type": "info",
          "text": "Pilgrim",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/tour-artworks/pilgrim.jpg",
            "caption": "Pilgrim, 120cm x 150cm, oil and gold leaf on linen"
          }
        },
        {
          "pitch": -3.79,
          "yaw": 28.69,
          "type": "info",
          "text": "Trust",
          "cssClass": "tour-media-hotspot",
          "media": {
            "type": "image",
            "src": "../assets/images/gallery-wood/wood-10-full.jpg",
            "caption": "The only things I trust are living mountains and sea breath, in numberless, nameless shades."
          }
        }
      ]
    }
  }
};
