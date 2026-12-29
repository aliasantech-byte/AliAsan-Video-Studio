import React from 'react';
import {Composition} from 'remotion';
import {Promo} from './Promo';

export const VideoRoot: React.FC = () => (
  <>
    <Composition id="Vertical" component={Promo} durationInFrames={600} fps={30} width={1080} height={1920} />
    <Composition id="Horizontal" component={Promo} durationInFrames={600} fps={30} width={1920} height={1080} />
  </>
);