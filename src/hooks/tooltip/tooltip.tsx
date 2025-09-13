import React, { forwardRef } from 'react';
import { Whisper, Popover } from 'rsuite';

interface DefaultPopoverProps {
  content: any;
  className?: string;
  [key: string]: any;
}

interface AppTooltipProps {
  placement: 'top' | 'bottom' | 'left' | 'right';
  data: any;
  className?: string;
  name: string;
  tooltipClass?: string;
}

// eslint-disable-next-line react/display-name
const DefaultPopover = forwardRef<HTMLDivElement, DefaultPopoverProps>(({ content, className, ...props }, ref) => (
  <Popover ref={ref} {...props} className={className} arrow={false}>
    <p>{content}</p>
  </Popover>
    ));
const AppTooltip: React.FC<AppTooltipProps> = ({
 placement, data, className, name, tooltipClass
}) => (
  <Whisper
    trigger="click"
    placement={placement}
    controlId={`control-id-${placement}`}
    speaker={
      <DefaultPopover content={data} className={tooltipClass} />
        }
  >
    <div className={className}>{name}</div>
  </Whisper>
);

export default AppTooltip;
