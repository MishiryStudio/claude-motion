import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {FPS, H, TL, W} from './lib';
import {FlightBeforeLicence, R02} from './tarboush/r02/FlightBeforeLicence';
import {R03, WrongTurn} from './tarboush/r03/WrongTurn';

export const Root: React.FC = () => (
  <>
    <Composition
      id="EffortVideo"
      component={EffortVideo}
      durationInFrames={Math.round(TL.duration * FPS)}
      fps={FPS}
      width={W}
      height={H}
    />
    <Composition
      id="TarboushR02"
      component={FlightBeforeLicence}
      durationInFrames={Math.round(R02.duration * R02.fps)}
      fps={R02.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="TarboushR03"
      component={WrongTurn}
      durationInFrames={Math.round(R03.duration * R03.fps)}
      fps={R03.fps}
      width={1080}
      height={1920}
    />
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
