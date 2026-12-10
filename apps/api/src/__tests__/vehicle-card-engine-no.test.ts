import { describe, expect, it } from 'bun:test';
import { engineOrMotorNumberText, vehicleCardEngineNo } from '../modules/pdf/helpers';

describe('vehicleCardEngineNo', () => {
  it('prints the engine number when the car has one', () => {
    expect(
      vehicleCardEngineNo({
        engineNumber: 'ENG-001',
        motorNumber1: 'MOT-1',
        motorNumber2: 'MOT-2',
      })
    ).toBe('ENG-001');
  });

  it('prints both motor numbers, one per line, when the engine number is empty', () => {
    expect(
      vehicleCardEngineNo({ engineNumber: null, motorNumber1: 'MOT-1', motorNumber2: ' MOT-2 ' })
    ).toBe('MOT-1\nMOT-2');
  });

  it('prints motor 1 alone when it is the only number', () => {
    expect(vehicleCardEngineNo({ engineNumber: '  ', motorNumber1: 'MOT-1' })).toBe('MOT-1');
  });

  it('joins both motor numbers with a slash for running text', () => {
    expect(engineOrMotorNumberText({ motorNumber1: 'MOT-1', motorNumber2: 'MOT-2' })).toBe(
      'MOT-1 / MOT-2'
    );
    expect(engineOrMotorNumberText({ engineNumber: 'ENG-001', motorNumber1: 'MOT-1' })).toBe(
      'ENG-001'
    );
    expect(engineOrMotorNumberText(null)).toBe('-');
  });

  it('prints motor 2 when engine and motor 1 are empty', () => {
    expect(
      vehicleCardEngineNo({ engineNumber: '', motorNumber1: null, motorNumber2: 'MOT-2' })
    ).toBe('MOT-2');
  });

  it('prints a dash when neither engine nor motor number is set', () => {
    expect(vehicleCardEngineNo({ engineNumber: null, motorNumber1: '', motorNumber2: '  ' })).toBe(
      '-'
    );
  });
});
