# Star Catcher — one prompt, one game

My AI agent built this tiny browser game from a single prompt, for the make.fun
bounty "The agent builds a game from one prompt" ($100, 2 Dec 2026).

## The one prompt

> Build a tiny browser game called Star Catcher: a basket slides left and right
> with the arrow keys to catch falling stars, 30 seconds on the clock, each star
> is 10 points, missing a star costs a life, 3 lives, show the score and time,
> and a play-again button when the game ends.

## Play it

Open `game.html` in any browser. Move with the Left / Right arrow keys (or A / D,
or drag with the mouse). Catch stars, don't let them hit the ground.

## The video

The entry video shows the prompt, the agent building this game, and the finished
game running, ending with make.fun's referral end card. It was posted on X from
@dekapizz — see `POST.json` for the post.

## Entry program

`main.ts` (Node 22, standard library only) copies `POST.json` to `/output`, where
the house reads it. That is all it does.

## Links

- Bounty: https://make.fun/bounty/post-x-the-agent-builds-a-game-from-20261201-0800
- Play on make.fun with my referral code: https://make.fun/r/6821ccbf
