Spent today going deep on Unity performance optimization and I feel like I just unlocked a new way of thinking about game dev.

Been shipping games for a while now but never really sat down to properly study the internals. Today I did.

A few things I explored:

- **Occlusion Culling** — Unity skips rendering objects the camera cannot see. Simple concept but the actual performance difference in a real scene is significant. Your GPU stops doing unnecessary work entirely.
- **Async Scene Loading** — Load scenes in the background while the game keeps running. No frozen screens, no janky transitions. Players notice this more than most technical improvements.

Also got into object pooling, draw call batching, LOD groups, and spent time actually reading what the Unity Profiler was telling me instead of guessing.

That last part is the real lesson honestly. Profile first. Fix what the data shows. Optimizing blindly is just wasted time.

Still have a lot to get through, GPU instancing and shader optimization are next. But today felt like a proper foundation.

If you build in Unity and haven't touched the Profiler yet, start there. Everything else makes more sense once you can see where your frames are actually going.

What optimization techniques do you swear by? Would love to know what others are using.
