import { useState } from 'react';

// FenceFrontDoor (Dec 16, 2026): the calculator's front door as a
// standalone, reusable unit, in Texas dress. Drop it on a page and a
// homeowner can start from their address instead of a button.
//
// One behavior differs from the national site's component of the
// same name, and it is forced by the ads safety freeze on the Texas
// tool file: on submit, this door NAVIGATES to
// /fence-calculator?address=<address> in all cases. The national
// door first tries a same-page postMessage handoff into an embedded
// tool frame, but the Texas tool file has no listener for that
// message and does not yet read the address parameter on load, so
// the typed address is carried in the URL and the visitor types it
// into the tool there. Adding the tool-side pickup is a separate,
// gated one-file change to the tool file, not part of the layout
// build that introduced this component.
//
// It collects nothing and stores nothing by itself. The address only
// reaches the lead pipeline if the homeowner goes on to Save or Send
// inside the tool, under the same rules as a direct visit.

interface FenceFrontDoorProps {
  heading?: string;
  subtext?: string;
  buttonLabel?: string;
}

const FenceFrontDoor = ({
  heading = 'Start with your address',
  subtext = 'Enter your address and the calculator flies to your yard. Draw your fence line, try materials, and see your estimate before you share any contact information.',
  buttonLabel = 'Design Your Fence'
}: FenceFrontDoorProps) => {
  const [address, setAddress] = useState('');

  const start = () => {
    const text = address.trim();
    if (!text) return;
    window.location.href =
      '/fence-calculator?address=' + encodeURIComponent(text);
  };

  return (
    <div className="bg-white border border-secondary rounded-lg p-6 sm:p-8 shadow-sm text-left">
      <h3 className="text-xl font-semibold text-foreground">{heading}</h3>
      <p className="text-muted-foreground mt-2">{subtext}</p>
      <div className="flex flex-col sm:flex-row gap-3 mt-5">
        <input
          type="text"
          value={address}
          onChange={(e) => setAddress(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') start();
          }}
          placeholder="Your address"
          aria-label="Your address"
          className="flex-1 px-4 py-3 border-[1.5px] border-input rounded-md text-[15px] text-foreground bg-white"
        />
        <button
          type="button"
          onClick={start}
          className="px-6 py-3 rounded-md bg-texas-terracotta text-white font-medium text-[15px] hover:bg-texas-earth transition-colors cursor-pointer"
        >
          {buttonLabel}
        </button>
      </div>
    </div>
  );
};

export default FenceFrontDoor;
