/*
 * Copyright (c) 2026 by Christian Kellner.
 * Licensed under Apache-2.0 with Commons Clause and Attribution/Naming Clause
 */

import { Button, Switch, Tag, Popover, Typography } from '@douyinfe/semi-ui-19';
import {
  IconAlertTriangle,
  IconBell,
  IconBriefcase,
  IconCopy,
  IconDelete,
  IconDescend2,
  IconEdit,
  IconHome,
  IconPlayCircle,
} from '@douyinfe/semi-icons';
import { useNavigate } from 'react-router-dom';

import './JobsTable.less';

const { Text } = Typography;

const getPopoverContent = (text) => <article className="jobPopoverContent">{text}</article>;

/**
 * @param {{ jobs: object[], onRun: Function, onStatusChange: Function, onListingRemoval: Function, onJobRemoval: Function }} props
 */
const JobsTable = ({ jobs, onRun, onStatusChange, onListingRemoval, onJobRemoval }) => {
  const navigate = useNavigate();

  return (
    <div className="jobsTable">
      {jobs.map((job) => (
        <div key={job.id} className={`jobsTable__row${job.enabled ? '' : ' jobsTable__row--inactive'}`}>
          <span className={`jobsTable__dot${job.enabled ? ' jobsTable__dot--active' : ''}`} />

          <div className="jobsTable__name" title={job.name}>
            {job.name}
          </div>

          <div className="jobsTable__stats">
            <span className="jobsTable__stat jobsTable__stat--blue">
              <IconHome size="small" />
              {job.numberOfFoundListings || 0}
            </span>
            <span className="jobsTable__stat jobsTable__stat--orange">
              <IconBriefcase size="small" />
              {job.provider.length || 0}
            </span>
            <span className="jobsTable__stat jobsTable__stat--purple">
              <IconBell size="small" />
              {job.notificationAdapter.length || 0}
            </span>
          </div>

          <div className="jobsTable__status">
            {job.isOnlyShared && (
              <Popover
                content={getPopoverContent(
                  'This job has been shared with you by another user, therefor it is read-only.',
                )}
              >
                <div>
                  <IconAlertTriangle style={{ color: 'rgba(var(--semi-yellow-7), 1)' }} />
                </div>
              </Popover>
            )}
            {job.running && (
              <Tag color="green" variant="light" size="small">
                RUNNING
              </Tag>
            )}
            <Switch
              onChange={(checked) => onStatusChange(job.id, checked)}
              checked={job.enabled}
              disabled={job.isOnlyShared}
              size="small"
            />
            <Text type="secondary" size="small">
              Active
            </Text>
          </div>

          <div className="jobsTable__actions">
            <Popover content={getPopoverContent('Run Job')}>
              <div>
                <Button
                  type="primary"
                  style={{ background: '#21aa21b5' }}
                  size="small"
                  theme="solid"
                  icon={<IconPlayCircle />}
                  disabled={job.isOnlyShared || job.running}
                  onClick={() => onRun(job.id)}
                />
              </div>
            </Popover>
            <Popover content={getPopoverContent('Edit a Job')}>
              <div>
                <Button
                  type="secondary"
                  size="small"
                  icon={<IconEdit />}
                  disabled={job.isOnlyShared}
                  onClick={() => navigate(`/jobs/edit/${job.id}`)}
                />
              </div>
            </Popover>
            <Popover content={getPopoverContent('Clone Job')}>
              <div>
                <Button
                  type="tertiary"
                  size="small"
                  icon={<IconCopy />}
                  disabled={job.isOnlyShared}
                  onClick={() => navigate('/jobs/new', { state: { cloneFrom: job.id } })}
                />
              </div>
            </Popover>
            <Popover content={getPopoverContent('Delete all found Listings of this Job')}>
              <div>
                <Button
                  type="danger"
                  size="small"
                  icon={<IconDescend2 />}
                  disabled={job.isOnlyShared}
                  onClick={() => onListingRemoval(job.id)}
                />
              </div>
            </Popover>
            <Popover content={getPopoverContent('Delete Job')}>
              <div>
                <Button
                  type="danger"
                  size="small"
                  icon={<IconDelete />}
                  disabled={job.isOnlyShared}
                  onClick={() => onJobRemoval(job.id)}
                />
              </div>
            </Popover>
          </div>
        </div>
      ))}
    </div>
  );
};

export default JobsTable;
