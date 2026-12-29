import React from 'react';
import {Composition, Still} from 'remotion';
import {ArticleCover} from './ArticleCover';
import {EffortVideo} from './EffortVideo';
import {FPS, H, TL, W} from './lib';
import {FlightBeforeLicence, R02} from './tarboush/r02/FlightBeforeLicence';
import {R03, WrongTurn} from './tarboush/r03/WrongTurn';
import {NotTheirWar, R04} from './tarboush/r04/NotTheirWar';
import {R05, StepFour} from './tarboush/r05/StepFour';
import {HomeStudio, R07} from './tarboush/r07/HomeStudio';
import {R08, Refused} from './tarboush/r08/Refused';
import {R09, TwoMoustaches} from './tarboush/r09/TwoMoustaches';
import {OneTarboosh, R01} from './tarboush/r01/OneTarboosh';
import {E01, TramSeller} from './thinair/e01/TramSeller';
import {E02, EiffelSale} from './thinair/e02/EiffelSale';
import {E03, FakeCountry} from './thinair/e03/FakeCountry';
import {ChessMachine, E04} from './thinair/e04/ChessMachine';
import {BridgeForSale, E05} from './thinair/e05/BridgeForSale';
import {Forger, E06} from './thinair/e06/Forger';
import {Heiress, E07} from './thinair/e07/Heiress';
import {Skyscraper, E08} from './thinair/e08/Skyscraper';
import {Princess, E09} from './thinair/e09/Princess';
import {Impostor, E10} from './thinair/e10/Impostor';
import {CanvasArmy, R10} from './tarboush/r10/CanvasArmy';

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
    <Composition
      id="TarboushR04"
      component={NotTheirWar}
      durationInFrames={Math.round(R04.duration * R04.fps)}
      fps={R04.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="TarboushR05"
      component={StepFour}
      durationInFrames={Math.round(R05.duration * R05.fps)}
      fps={R05.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="TarboushR07"
      component={HomeStudio}
      durationInFrames={Math.round(R07.duration * R07.fps)}
      fps={R07.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="TarboushR08"
      component={Refused}
      durationInFrames={Math.round(R08.duration * R08.fps)}
      fps={R08.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="TarboushR09"
      component={TwoMoustaches}
      durationInFrames={Math.round(R09.duration * R09.fps)}
      fps={R09.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="TarboushR10"
      component={CanvasArmy}
      durationInFrames={Math.round(R10.duration * R10.fps)}
      fps={R10.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="TarboushR01"
      component={OneTarboosh}
      durationInFrames={Math.round(R01.duration * R01.fps)}
      fps={R01.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE01"
      component={TramSeller}
      durationInFrames={Math.round(E01.duration * E01.fps)}
      fps={E01.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE02"
      component={EiffelSale}
      durationInFrames={Math.round(E02.duration * E02.fps)}
      fps={E02.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE03"
      component={FakeCountry}
      durationInFrames={Math.round(E03.duration * E03.fps)}
      fps={E03.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE04"
      component={ChessMachine}
      durationInFrames={Math.round(E04.duration * E04.fps)}
      fps={E04.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE05"
      component={BridgeForSale}
      durationInFrames={Math.round(E05.duration * E05.fps)}
      fps={E05.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE06"
      component={Forger}
      durationInFrames={Math.round(E06.duration * E06.fps)}
      fps={E06.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE07"
      component={Heiress}
      durationInFrames={Math.round(E07.duration * E07.fps)}
      fps={E07.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE08"
      component={Skyscraper}
      durationInFrames={Math.round(E08.duration * E08.fps)}
      fps={E08.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE09"
      component={Princess}
      durationInFrames={Math.round(E09.duration * E09.fps)}
      fps={E09.fps}
      width={1080}
      height={1920}
    />
    <Composition
      id="ThinAirE10"
      component={Impostor}
      durationInFrames={Math.round(E10.duration * E10.fps)}
      fps={E10.fps}
      width={1080}
      height={1920}
    />
    <Still id="ArticleCover" component={ArticleCover} width={2000} height={800} />
  </>
);
