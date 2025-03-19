const fishingTopics = [
  {
    category: "Fishing Basics",
    id: 1,
    data: [
      {
        id: 101,
        title: "Choosing the Right Fishing Rod",
        content: "Selecting a fishing rod depends on the type of fishing you plan to do. Spinning rods are versatile for beginners, ideal for casting light lures in freshwater. Fly rods are used for fly fishing, typically in rivers for trout. For heavy-duty saltwater fishing, opt for a sturdy trolling rod. Consider rod length, action (flexibility), and power to match your target fish and environment."
      },
      {
        id: 102,
        title: "Understanding Fishing Lines",
        content: "Fishing lines come in three main types: monofilament, fluorocarbon, and braided. Monofilament is affordable and easy to handle, great for beginners. Fluorocarbon is nearly invisible underwater and more durable, ideal for clear water. Braided lines are strong and thin, perfect for heavy fish in dense cover. Choose the line based on water clarity, target species, and your rod setup."
      },
      {
        id: 103,
        title: "Types of Fishing Baits",
        content: "Baits can be live or artificial. Live baits like worms, minnows, or shrimp attract a wide range of fish but require careful handling. Artificial lures, such as spinners, jigs, and crankbaits, mimic prey and can be reused. Soft plastics are versatile for bass fishing. Match your bait to the fish species and water conditions for the best results."
      },
      {
        id: 104,
        title: "Basic Casting Techniques",
        content: "Casting is a fundamental skill in fishing. For a spinning reel, hold the rod with your dominant hand, open the bail, and pinch the line with your finger. Point the rod tip at your target, then flick your wrist to release the line as you cast forward. Practice in an open area to improve accuracy and distance. Adjust your technique based on wind and water conditions."
      },
      {
        id: 105,
        title: "Knots Every Angler Should Know",
        content: "Knowing how to tie strong knots is essential for fishing. The Improved Clinch Knot is reliable for securing a hook to the line. The Palomar Knot is strong and simple, perfect for tying on lures. For joining two lines, use the Double Uni Knot. Practice these knots at home to ensure they hold under pressure when you’re on the water."
      },
      {
        id: 106,
        title: "Safety Tips for Beginners",
        content: "Fishing safety starts with preparation. Always wear a life jacket when fishing from a boat or near deep water. Check the weather forecast to avoid storms. Use sunscreen and wear a hat to protect against UV rays. Handle hooks carefully to avoid injury, and keep a first-aid kit handy. Let someone know your fishing location and expected return time."
      }
    ]
  },
  {
    category: "Fish Species",
    id: 2,
    data: [
      {
        id: 201,
        title: "All About Trout",
        content: "Trout are freshwater fish found in cold, clear rivers and lakes. They include species like rainbow, brown, and brook trout. Trout prefer water temperatures between 50-60°F and feed on insects, small fish, and crustaceans. Use lightweight spinning gear with small lures or flies. Early mornings or late evenings are the best times to catch them."
      },
      {
        id: 202,
        title: "Catching Bass",
        content: "Bass, including largemouth and smallmouth, are popular game fish in lakes and ponds. They thrive in warm water (65-80°F) and hide near structures like logs or weeds. Use soft plastics, crankbaits, or topwater lures to attract bass. Fish during dawn or dusk when they’re most active, and target shady areas on sunny days."
      },
      {
        id: 203,
        title: "Fishing for Salmon",
        content: "Salmon are migratory fish found in both freshwater and saltwater. Species like Chinook, Coho, and Atlantic salmon are prized for their size and fight. Troll with spoons or herring in deep water, or use drift fishing in rivers during spawning runs. Timing is key—research local salmon runs to fish at peak migration periods."
      },
      {
        id: 204,
        title: "Pike and Muskie Basics",
        content: "Northern pike and muskies are aggressive predators in freshwater lakes and rivers. They have sharp teeth, so use a steel leader to prevent bite-offs. Large spoons, spinnerbaits, and jerkbaits work well. Fish in weedy areas or drop-offs, and be patient—these fish strike hard but can be elusive."
      },
      {
        id: 205,
        title: "Catfish Hunting Tips",
        content: "Catfish are bottom-dwellers found in rivers, lakes, and ponds. They feed on almost anything, making them easy to bait with stink bait, chicken liver, or worms. Use a heavy rod with a slip-sinker rig to keep the bait on the bottom. Night fishing is often most productive, as catfish are more active in the dark."
      },
      {
        id: 206,
        title: "Perch and Panfish",
        content: "Perch, crappie, and bluegill are small but abundant panfish, perfect for beginners. They school in shallow waters near docks or vegetation. Use small jigs, worms, or minnows with ultralight gear. Spring and early summer are ideal for catching them, especially during spawning season when they’re close to shore."
      }
    ]
  },
  {
    category: "Fishing Techniques",
    id: 3,
    data: [
      {
        id: 301,
        title: "Fly Fishing Essentials",
        content: "Fly fishing uses artificial flies to mimic insects and attract fish like trout or salmon. It requires a specialized fly rod, reel, and weighted line. Cast by whipping the rod back and forth to place the fly on the water’s surface. Practice casting on land first, and target riffles or pools where fish feed."
      },
      {
        id: 302,
        title: "Trolling for Big Fish",
        content: "Trolling involves dragging lures or bait behind a moving boat to cover large areas of water. It’s effective for species like salmon, walleye, or tuna. Use a downrigger to control lure depth, and vary your speed to find what works. Keep multiple lines out to increase your chances of a strike."
      },
      {
        id: 303,
        title: "Ice Fishing Guide",
        content: "Ice fishing is popular in winter on frozen lakes. Drill a hole through the ice using an auger, and use a small rod with jigs or live bait. Set up a portable shelter to stay warm, and use a fish finder to locate schools. Safety is key—ensure the ice is at least 4 inches thick before walking on it."
      },
      {
        id: 304,
        title: "Surf Fishing Tips",
        content: "Surf fishing targets fish like striped bass or redfish from the shoreline. Use a long rod (10-12 feet) to cast beyond the breakers. Sand spikes hold your rod while you wait for a bite. Bait with shrimp, squid, or cut fish, and fish during high tide for the best results."
      },
      {
        id: 305,
        title: "Bottom Fishing Strategies",
        content: "Bottom fishing targets species like catfish or flounder that feed near the lake or ocean floor. Use a sinker to keep your bait down, and a circle hook to avoid gut-hooking fish. Fish near drop-offs, reefs, or channels where bottom-dwellers congregate. Patience is key, as bites can take time."
      },
      {
        id: 306,
        title: "Jigging Techniques",
        content: "Jigging involves bouncing a weighted lure (jig) up and down to attract fish. It’s effective for species like bass, walleye, or cod. Use a vertical jigging motion in deep water, or cast and retrieve in shallow areas. Vary your speed and rhythm to mimic injured prey and trigger strikes."
      }
    ]
  },
  {
    category: "Fishing Gear and Equipment",
    id: 4,
    data: [
      {
        id: 401,
        title: "Essential Fishing Tackle",
        content: "A well-stocked tackle box is key for any angler. Include hooks (sizes 2-10), sinkers, bobbers, swivels, and a variety of lures. Carry pliers for removing hooks, a knife for cutting line, and extra line in case of breakage. Organize your tackle by type to quickly find what you need on the water."
      },
      {
        id: 402,
        title: "Choosing a Fishing Reel",
        content: "Reels come in three main types: spinning, baitcasting, and spincast. Spinning reels are easy to use for beginners and versatile for most fishing. Baitcasting reels offer precision for experienced anglers but require practice. Spincast reels are simple, ideal for kids. Match your reel to your rod and target species."
      },
      {
        id: 403,
        title: "Best Fishing Nets",
        content: "A landing net helps safely bring fish to shore or into the boat. Choose a net with a soft, knotless mesh to protect fish scales if you plan to release them. For small fish, a 20-inch hoop is sufficient; for larger fish like pike, opt for a 30-inch hoop with a long handle."
      },
      {
        id: 404,
        title: "Fishing Clothing and Accessories",
        content: "Wear breathable, quick-dry clothing to stay comfortable. Polarized sunglasses reduce glare, helping you spot fish. A wide-brimmed hat and sunscreen protect against UV rays. Waterproof boots or waders are essential for river fishing. Carry a small backpack for gear, snacks, and a water bottle."
      },
      {
        id: 405,
        title: "Fish Finders and Electronics",
        content: "Fish finders use sonar to locate fish and map underwater structures. Portable units are great for small boats or kayaks, while fixed units suit larger vessels. Look for features like GPS, depth readings, and temperature sensors. Learn to interpret the display to find fish-holding areas like drop-offs or weed beds."
      },
      {
        id: 406,
        title: "Maintaining Your Gear",
        content: "Proper gear maintenance extends its lifespan. Rinse rods, reels, and tackle with freshwater after saltwater fishing to prevent corrosion. Lubricate reels annually and check for worn parts. Store rods vertically or in a rack to avoid bending. Keep lures dry to prevent rust, and replace damaged hooks."
      }
    ]
  },
  {
    category: "Fishing Locations",
    id: 5,
    data: [
      {
        id: 501,
        title: "Lake Fishing Tips",
        content: "Lakes offer diverse fishing opportunities. Target areas with structure like fallen trees, weed beds, or drop-offs where fish hide. Early morning or late evening are prime times. Use a fish finder to locate deep holes or schools of baitfish."
      },
      {
        id: 502,
        title: "River and Stream Fishing",
        content: "Rivers and streams are ideal for trout and salmon. Fish in pools, riffles, or behind rocks where currents slow down. Wade carefully to avoid spooking fish, and use natural baits like worms or flies. Check local regulations for restricted areas."
      },
      {
        id: 503,
        title: "Ocean and Saltwater Fishing",
        content: "Saltwater fishing targets species like tuna, marlin, or redfish. Fish from piers, beaches, or boats. Look for tidal movements—high tide often brings fish closer to shore. Use heavy tackle to handle strong ocean currents and big fish."
      }
    ]
  },
  {
    category: "Fishing Regulations and Ethics",
    id: 6,
    data: [
      {
        id: 601,
        title: "Understanding Fishing Licenses",
        content: "Most regions require a fishing license to fish legally. Licenses support conservation efforts and regulate fishing. Check local laws for age requirements, fees, and seasonal restrictions. Some areas offer annual or daily licenses—choose based on how often you fish."
      },
      {
        id: 602,
        title: "Catch and Release Best Practices",
        content: "Catch and release helps preserve fish populations. Use barbless hooks for easy removal, and handle fish with wet hands to protect their slime layer. Keep fish in the water as much as possible, and release them quickly to reduce stress. Avoid fishing during spawning seasons."
      },
      {
        id: 603,
        title: "Size and Bag Limits",
        content: "Size and bag limits regulate how many fish you can keep and their minimum/maximum sizes. These rules protect fish stocks and ensure sustainable fishing. Measure fish accurately and release those outside the legal size range. Check local regulations, as limits vary by species and location."
      },
      {
        id: 604,
        title: "Environmental Responsibility",
        content: "Respect the environment by leaving no trace. Don’t litter—pack out all trash, including fishing line and bait containers. Avoid trampling vegetation, and don’t disturb wildlife. Use eco-friendly gear, like lead-free sinkers, to minimize your impact on aquatic ecosystems."
      },
      {
        id: 605,
        title: "Fishing Etiquette",
        content: "Follow unwritten rules to ensure a good experience for all anglers. Don’t crowd other fishermen—give them space to cast. Keep noise low to avoid spooking fish. If fishing on private property, get permission from the landowner. Share popular spots fairly by taking turns."
      },
      {
        id: 606,
        title: "Protecting Endangered Species",
        content: "Some fish species are protected due to declining populations. Learn to identify endangered fish in your area, such as certain sturgeon or salmon species. If you catch one, release it immediately without removing it from the water. Report sightings to local wildlife agencies to support conservation efforts."
      }
    ]
  }
];

export default fishingTopics;
