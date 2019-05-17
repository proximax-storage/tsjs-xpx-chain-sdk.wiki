import { MosaicHttp, NetworkType, MosaicId } from "tsjs-xpx-catapult-sdk";

const API_URL = 'http://bcstage1.xpxsirius.io:3000';
const NETWORK_TYPE = NetworkType.PRIVATE_TEST;
//const API_URL = 'http://localhost:3000';
//const NETWORK_TYPE = NetworkType.MIJIN_TEST;

const mosaicHttp = new MosaicHttp(API_URL);

const getMosaicInformation = () => {
    const mosaicId = new MosaicId([
        481110499,
        231112638
    ]);

    mosaicHttp.getMosaic(mosaicId).subscribe(mosaicInfo => {
        console.log(mosaicInfo.mosaicId.toHex());
        console.log(mosaicInfo);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    })
}


const getMosaicsInformationForSetOfMosaics = () => {
    const mosaicId1 = new MosaicId([
        481110499,
        231112638
    ]);
    const mosaicId2 = new MosaicId([
        519256100,
        642862634
    ]);
    mosaicHttp.getMosaics([mosaicId1, mosaicId2]).subscribe(mosaicInfo => {
        console.log(mosaicInfo);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    })
}

const getMosaicNames = () => {
    const mosaicId1 = new MosaicId([
        481110499,
        231112638
    ]);
    const mosaicId2 = new MosaicId([
        519256100,
        642862634
    ]);
    mosaicHttp.getMosaicNames([mosaicId1, mosaicId2]).subscribe(mosaicNames => {
        console.log(mosaicNames);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    })
}

export {
    getMosaicInformation,
    getMosaicsInformationForSetOfMosaics,
    getMosaicNames
}