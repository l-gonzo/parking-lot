// React
import React from 'react';
import * as wjGauge from '@mescius/wijmo.react.gauge';
export const GdashGauge = ({ color, value }) => (<wjGauge.BulletGraph className="gauge1" min={0} max={250} showText='Value' face={{ thickness: 0.1 }} pointer={{ color, thickness: 0 }} bad={0} good={0} target={100} thumbSize={22} ranges={[{ min: 97, max: 103, color: 'rgb(210, 209, 207)' }]} value={Math.round(100 * value)}/>);
