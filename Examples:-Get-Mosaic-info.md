```typescript
import { MosaicHttp, MosaicId } from "tsjs-xpx-chain-sdk";

const API_URL = 'http://localhost:3000';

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
    mosaicHttp.getMosaicsNames([mosaicId1, mosaicId2]).subscribe(mosaicNames => {
        console.log(mosaicNames);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    })
}

const getMosaicLevy = () => {
    const mosaicId1 = new MosaicId([
        481110499,
        231112638
    ]);
    mosaicHttp.getMosaicLevy(mosaicId1).subscribe(mosaicLevy => {
        console.log(mosaicLevy);
    }, error => {
        console.error(error); // will return 404 if no levy found
    }, () => {
        console.log('done.');
    })
}

const getMosaicRichlist = () => {
    const mosaicId1 = new MosaicId([
        481110499,
        231112638
    ]);
    mosaicHttp.getMosaicRichlist(mosaicId1).subscribe(richlistEntries => {
        console.log(richlistEntries);
    }, error => {
        console.error(error);
    }, () => {
        console.log('done.');
    })
}

getMosaicInformation();
getMosaicsInformationForSetOfMosaics();
getMosaicNames();
getMosaicLevy();
getMosaicRichlist();
```
