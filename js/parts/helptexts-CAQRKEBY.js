import"./chunk-PFR67E7G.js";var e={"":`usage: ros2 [-h] [--use-python-default-buffering]
            Call \`ros2 <command> -h\` for more detailed usage. ...

ros2 is an extensible command-line tool for ROS 2.

options:
  -h, --help            show this help message and exit
  --use-python-default-buffering
                        Do not force line buffering in stdout and instead use
                        the python default buffering, which might be affected
                        by PYTHONUNBUFFERED/-u and depends on whatever stdout
                        is interactive or not

Commands:
  action     Various action related sub-commands
  bag        Various rosbag related sub-commands
  component  Various component related sub-commands
  daemon     Various daemon related sub-commands
  doctor     Check ROS setup and other potential issues
  interface  Show information about ROS interfaces
  launch     Run a launch file
  lifecycle  Various lifecycle related sub-commands
  multicast  Various multicast related sub-commands
  node       Various node related sub-commands
  param      Various param related sub-commands
  pkg        Various package related sub-commands
  plugin     Various plugin related sub-commands
  run        Run a package specific executable
  security   Various security related sub-commands
  service    Various service related sub-commands
  topic      Various topic related sub-commands
  wtf        Use \`wtf\` as alias to \`doctor\`

  Call \`ros2 <command> -h\` for more detailed usage.`,action:`usage: ros2 action [-h]
                   Call \`ros2 action <command> -h\` for more detailed usage. ...

Various action related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  echo       Echo a action
  find       Find actions from type
  info       Print information about an action
  list       Output a list of action names
  send_goal  Send an action goal
  type       Print a action's type

  Call \`ros2 action <command> -h\` for more detailed usage.`,"action echo":`usage: ros2 action echo [-h] [--interfaces interfaces_name_list] [--csv]
                        [--full-length] [--truncate-length TRUNCATE_LENGTH]
                        [--no-arr] [--no-str] [--flow-style]
                        [--qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}]
                        [--qos-depth N]
                        [--qos-history {system_default,keep_last,keep_all,unknown}]
                        [--qos-reliability {system_default,reliable,best_effort,unknown,best_available}]
                        [--qos-durability {system_default,transient_local,volatile,unknown,best_available}]
                        [--qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}]
                        [--qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS]
                        action_name [action_type]

Echo a action

positional arguments:
  action_name           Name of the ROS action to echo (e.g. '/fibonacci')
  action_type           Type of the ROS action (e.g.
                        'example_interfaces/action/Fibonacci')

options:
  -h, --help            show this help message and exit
  --interfaces, -i interfaces_name_list
                        Specify a action interfaces list are output. "|" is
                        used as a delimiter for multiple action interfaces.
                        Action interfaces include "GOAL_SERVICE",
                        "CANCEL_SERVICE", "RESULT_SERVICE", "FEEDBACK_TOPIC"
                        and "STATUS_TOPIC". If this option is not set, output
                        messages from all interfaces of the action.
  --csv                 Output all recursive fields separated by commas (e.g.
                        for plotting).
  --full-length, -f     Output all elements for arrays, bytes, and string with
                        a length > '--truncate-length', by default they are
                        truncated after '--truncate-length' elements with
                        '...''
  --truncate-length, -l TRUNCATE_LENGTH
                        The length to truncate arrays, bytes, and string to
                        (default: 128)
  --no-arr              Don't print array fields of messages
  --no-str              Don't print string fields of messages
  --flow-style          Print collections in the block style (not available
                        with csv format)
  --qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}
                        Quality of service preset profile to action
                        introspection with (default: services_default)
  --qos-depth N         Queue size setting to action introspection with
                        (overrides depth value of --qos-profile option,
                        default: 10)
  --qos-history {system_default,keep_last,keep_all,unknown}
                        History of samples setting to action introspection
                        with (overrides history value of --qos-profile option,
                        default: keep_last)
  --qos-reliability {system_default,reliable,best_effort,unknown,best_available}
                        Quality of service reliability setting to action
                        introspection with (overrides reliability value of
                        --qos-profile option, default: reliable )
  --qos-durability {system_default,transient_local,volatile,unknown,best_available}
                        Quality of service durability setting to action
                        introspection with (overrides durability value of
                        --qos-profile option, default: volatile )
  --qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}
                        Quality of service liveliness setting to action
                        introspection with (overrides liveliness value of
                        --qos-profile option, default system_default)
  --qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS
                        Quality of service liveliness lease duration setting
                        to action introspection with (overrides liveliness
                        lease duration value of --qos-profile option, default:
                        0 nanoseconds)`,"action find":`usage: ros2 action find [-h] [-c] action_type

Find actions from type

positional arguments:
  action_type          Name of the ROS action type to find (e.g.
                       'test_msgs/action/Fibonacci')

options:
  -h, --help           show this help message and exit
  -c, --count-actions  Only display the number of actions discovered`,"action info":`usage: ros2 action info [-h] [-t] [-c] action_name

Print information about an action

positional arguments:
  action_name       Name of the ROS action to get info (e.g. '/fibonacci')

options:
  -h, --help        show this help message and exit
  -t, --show-types  Additionally show the action type
  -c, --count       Only display the number of action clients and action
                    servers`,"action list":`usage: ros2 action list [-h] [-t] [-c]

Output a list of action names

options:
  -h, --help           show this help message and exit
  -t, --show-types     Additionally show the action type
  -c, --count-actions  Only display the number of actions discovered`,"action send_goal":`usage: ros2 action send_goal [-h] [-f] [-t N]
                             action_name action_type [--stdin | goal]

Send an action goal

positional arguments:
  action_name      Name of the ROS action (e.g. '/fibonacci')
  action_type      Type of the ROS action (e.g.
                   'example_interfaces/action/Fibonacci')
  goal             Goal request values in YAML format (e.g. '{order: 10}')

options:
  -h, --help       show this help message and exit
  --stdin          Read goal from standard input
  -f, --feedback   Echo feedback messages for the goal
  -t, --timeout N  Wait for N seconds until action server becomes available,
                   goal is sent, and result is received. Also applies to goal
                   cancellation if interrupted. (default: waits indefinitely)`,"action type":`usage: ros2 action type [-h] action_name

Print a action's type

positional arguments:
  action_name  Name of the ROS action to get info (e.g. '/fibonacci')

options:
  -h, --help   show this help message and exit`,bag:`usage: ros2 bag [-h] Call \`ros2 bag <command> -h\` for more detailed usage. ...

Various rosbag related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  burst    Burst data from a bag
  convert  Given an input bag, write out a new bag with different settings
  info     Print information about a bag to the screen
  list     Print information about available plugins to the screen
  play     Play back ROS data from a bag
  record   Record ROS data to a bag
  reindex  Reconstruct metadata file for a bag

  Call \`ros2 bag <command> -h\` for more detailed usage.`,"bag burst":`usage: ros2 bag burst [-h] [-s {mcap,sqlite3}]
                      [--read-ahead-queue-size READ_AHEAD_QUEUE_SIZE]
                      [--topics TOPICS [TOPICS ...]]
                      [--services SERVICES [SERVICES ...]]
                      [--actions ACTIONS [ACTIONS ...]]
                      [--qos-profile-overrides-path QOS_PROFILE_OVERRIDES_PATH]
                      [--remap REMAP [REMAP ...]]
                      [--storage-config-file STORAGE_CONFIG_FILE]
                      [--start-offset START_OFFSET] [-n NUM_MESSAGES]
                      bag_path

Burst data from a bag

positional arguments:
  bag_path              Bag to open.

options:
  -h, --help            show this help message and exit
  -s, --storage {mcap,sqlite3}
                        Storage implementation of bag. By default attempts to
                        detect automatically - use this argument to override.
  --read-ahead-queue-size READ_AHEAD_QUEUE_SIZE
                        size of message queue rosbag tries to hold in memory
                        to help deterministic playback. Larger size will
                        result in larger memory needs but might prevent delay
                        of message playback.
  --topics TOPICS [TOPICS ...]
                        topics to replay, separated by space. At least one
                        topic needs to be specified. If this parameter isn't
                        specified, all topics will be replayed.
  --services SERVICES [SERVICES ...]
                        services to replay, separated by space. At least one
                        service needs to be specified. If this parameter isn't
                        specified, all services will be replayed.
  --actions ACTIONS [ACTIONS ...]
                        actions to replay, separated by space. At least one
                        action needs to be specified. If this parameter isn't
                        specified, all actions will be replayed.
  --qos-profile-overrides-path QOS_PROFILE_OVERRIDES_PATH
                        Path to a yaml file defining overrides of the QoS
                        profile for specific topics.
  --remap, -m REMAP [REMAP ...]
                        list of topics to be remapped: in the form
                        "old_topic1:=new_topic1 old_topic2:=new_topic2 etc."
  --storage-config-file STORAGE_CONFIG_FILE
                        Path to a yaml file defining storage specific
                        configurations. See storage plugin documentation for
                        the format of this file.
  --start-offset START_OFFSET
                        Start the playback player this many seconds into the
                        bag file.
  -n, --num-messages NUM_MESSAGES
                        Burst the specified number of messages, then pause.`,"bag convert":`usage: ros2 bag convert [-h] [-i uri [storage_id ...]]
                        [--input-options INPUT_OPTIONS] -o OUTPUT_OPTIONS

Given an input bag, write out a new bag with different settings

options:
  -h, --help            show this help message and exit
  -i, --input uri [storage_id ...]
                        URI (and optional storage ID) of an input bag. May be
                        provided more than once for multiple input bags.
                        Storage ID options are: mcap, sqlite3.
  --input-options INPUT_OPTIONS
                        (Optional) YAML file with options for input bags. Must
                        have one top-level key "input_bags", which contains a
                        sequence of StorageOptions objects. Either --input or
                        --input-options must be provided, but not both.
  -o, --output-options OUTPUT_OPTIONS
                        YAML file with options for output bags. Must have one
                        top-level key "output_bags", which contains a sequence
                        of StorageOptions/RecordOptions objects. See README.md
                        for some examples.`,"bag info":`usage: ros2 bag info [-h] [-s {mcap,sqlite3}] [-t] [-v]
                     [--sort {name,count,type}]
                     bag_path

Print information about a bag to the screen

positional arguments:
  bag_path              Bag to open.

options:
  -h, --help            show this help message and exit
  -s, --storage {mcap,sqlite3}
                        Storage implementation of bag. By default attempts to
                        detect automatically - use this argument to override.
  -t, --topic-name      Only display topic names.
  -v, --verbose         Display verbose information about request/response
                        services, actions and print messages size contribution
                        on per topic bases.
  --sort {name,count,type}
                        Configuration for sorting of output. By default sorts
                        by topic name - use this argument to override.`,"bag list":`usage: ros2 bag list [-h] [-v] {storage,converter,compressor,decompressor}

Print information about available plugins to the screen

positional arguments:
  {storage,converter,compressor,decompressor}
                        lists available plugins

options:
  -h, --help            show this help message and exit
  -v, --verbose         output verbose information about the available plugin`,"bag play":`usage: ros2 bag play [-h] [-i uri [storage_id ...]]
                     [--read-ahead-queue-size READ_AHEAD_QUEUE_SIZE] [-r RATE]
                     [--topics topic [topic ...]]
                     [--services service [service ...]]
                     [--actions action [action ...]] [-e REGEX]
                     [-x EXCLUDE_REGEX] [--exclude-topics topic [topic ...]]
                     [--exclude-services service [service ...]]
                     [--exclude-actions action [action ...]]
                     [--qos-profile-overrides-path QOS_PROFILE_OVERRIDES_PATH]
                     [-l] [--remap REMAP [REMAP ...]]
                     [--storage-config-file STORAGE_CONFIG_FILE]
                     [--clock [Hz] |
                     --clock-topics CLOCK_TOPICS [CLOCK_TOPICS ...] |
                     --clock-topics-all] [-d DELAY]
                     [--playback-duration PLAYBACK_DURATION]
                     [--playback-until-sec PLAYBACK_UNTIL_SEC |
                     --playback-until-nsec PLAYBACK_UNTIL_NSEC]
                     [--disable-keyboard-controls] [-p]
                     [--start-offset START_OFFSET]
                     [--wait-for-all-acked TIMEOUT] [--disable-loan-message]
                     [--publish-service-requests] [--send-actions-as-client]
                     [--service-requests-source {service_introspection,client_introspection}]
                     [--message-order {received,sent}]
                     [--log-level {debug,info,warn,error,fatal}]
                     [--progress-bar-update-rate Hz]
                     [--progress-bar-separation-lines NUM_SEPARATION_LINES]
                     [bag_path]

Play back ROS data from a bag

positional arguments:
  bag_path              Bag to open. Use --input instead to provide an input
                        bag with a specific storage ID.

options:
  -h, --help            show this help message and exit
  -i, --input uri [storage_id ...]
                        URI (and optional storage ID) of an input bag. May be
                        provided more than once for multiple input bags.
                        Storage ID options are: sqlite3, mcap.
  --read-ahead-queue-size READ_AHEAD_QUEUE_SIZE
                        size of message queue rosbag tries to hold in memory
                        to help deterministic playback. Larger size will
                        result in larger memory needs but might prevent delay
                        of message playback.
  -r, --rate RATE       rate at which to play back messages. Valid range >
                        0.0.
  --topics topic [topic ...]
                        Space-delimited list of topics to play.
  --services service [service ...]
                        Space-delimited list of services to play.
  --actions action [action ...]
                        Space-delimited list of actions to play.
  -e, --regex REGEX     Play only topics, services and actions matches with
                        regular expression.
  -x, --exclude-regex EXCLUDE_REGEX
                        regular expressions to exclude topics, services and
                        actions from replay.
  --exclude-topics topic [topic ...]
                        Space-delimited list of topics not to play.
  --exclude-services service [service ...]
                        Space-delimited list of services not to play.
  --exclude-actions action [action ...]
                        Space-delimited list of actions not to play.
  --qos-profile-overrides-path QOS_PROFILE_OVERRIDES_PATH
                        Path to a yaml file defining overrides of the QoS
                        profile for specific topics.
  -l, --loop            enables loop playback when playing a bagfile: it
                        starts back at the beginning on reaching the end and
                        plays indefinitely.
  --remap, -m REMAP [REMAP ...]
                        list of topics to be remapped: in the form
                        "old_topic1:=new_topic1 old_topic2:=new_topic2 etc."
  --storage-config-file STORAGE_CONFIG_FILE
                        Path to a yaml file defining storage specific
                        configurations. See storage plugin documentation for
                        the format of this file.
  --clock [Hz]          Publish to /clock at a specific frequency in Hz, to
                        act as a ROS Time Source. Value must be positive.
                        Defaults to not publishing.If specified, /clock topic
                        in the bag file is excluded to publish.
  --clock-topics CLOCK_TOPICS [CLOCK_TOPICS ...]
                        List of topics separated by spaces that will trigger a
                        /clock update when a message is published on them
  --clock-topics-all    Publishes an update on /clock immediately before each
                        replayed message
  -d, --delay DELAY     Sleep duration before play (loops are not affected),
                        in seconds.Negative durations invalid.
  --playback-duration PLAYBACK_DURATION
                        Playback duration, in seconds. Negative durations mark
                        an infinite playback. Default is -1. When positive,
                        the maximum effective time between \`playback-until-*\`
                        and this argument will determine when playback stops.
  --playback-until-sec PLAYBACK_UNTIL_SEC
                        Playback until timestamp, expressed in seconds since
                        epoch. Mutually exclusive argument with \`--playback-
                        until-nsec\`. Use when floating point to integer
                        conversion error is not a concern. A negative value
                        disables this feature. Default is -1.000000. When
                        positive, the maximum effective time between
                        \`--playback-duration\` and this argument will determine
                        when playback stops.
  --playback-until-nsec PLAYBACK_UNTIL_NSEC
                        Playback until timestamp, expressed in nanoseconds
                        since epoch. Mutually exclusive argument with
                        \`--playback-until-sec\`. Use when floating point to
                        integer conversion error matters for your use case. A
                        negative value disables this feature. Default is -1.
                        When positive, the maximum effective time between
                        \`--playback-duration\` and this argument will determine
                        when playback stops.
  --disable-keyboard-controls
                        disables keyboard controls for playback
  -p, --start-paused    Start the playback player in a paused state.
  --start-offset START_OFFSET
                        Start the playback player this many seconds into the
                        bag file.
  --wait-for-all-acked TIMEOUT
                        Wait until all published messages are acknowledged by
                        all subscribers or until the timeout elapses in
                        millisecond before play is terminated. Especially for
                        the case of sending message with big size in a short
                        time. Negative timeout is invalid. 0 means wait
                        forever until all published messages are acknowledged
                        by all subscribers. Note that this option is valid
                        only if the publisher's QOS profile is RELIABLE.
  --disable-loan-message
                        Disable to publish as loaned message. By default, if
                        loaned message can be used, messages are published as
                        loaned message. It can help to reduce the number of
                        data copies, so there is a greater benefit for sending
                        big data.
  --publish-service-requests
                        Publish recorded service requests instead of recorded
                        service events
  --send-actions-as-client
                        Send the send_goal request, cancel_goal request, and
                        get_result request respectively based on the recorded
                        send_goal, cancel_goal, and get_result event messages.
                        Note that the messages from action's "status topic"
                        and "feedback topic" will not be sent because they are
                        expected to be sent from the action server side.
  --service-requests-source {service_introspection,client_introspection}
                        Determine the source of the service requests to be
                        replayed. This option only makes sense if the "--
                        publish-service-requests" or "--send-actions-as-
                        client" option is set. By default, the service
                        requests replaying from recorded service introspection
                        message.
  --message-order {received,sent}
                        The reference to use for bag message chronological
                        ordering. Choices: reception timestamp, publication
                        timestamp. Default: reception timestamp. If messages
                        are significantly disordered (within a single bag or
                        across multiple bags), replayed messages may not be
                        correctly ordered. A possible solution could be to
                        increase the read_ahead_queue_size value to buffer
                        (and order) more messages.
  --log-level {debug,info,warn,error,fatal}
                        Logging level.

Progress bar:
  Settings for progress bar

  --progress-bar-update-rate Hz
                        Print a progress bar for the playback with a specified
                        maximum update rate in times per second (Hz). Default
                        is 3 Hz. Negative values mark an update for every
                        published message, while a zero value disables the
                        progress bar.
  --progress-bar-separation-lines NUM_SEPARATION_LINES
                        Then number of lines to separate the progress bar from
                        the rest of the playback player output. Negative
                        values are invalid. Default is 2. This option makes
                        sense only if the progress bar is enabled. Large
                        values are useful if external log messages from other
                        nodes are shorter than the progress bar string and are
                        printed at a rate higher than the progress bar update
                        rate. In these cases, a larger value will avoid the
                        external log message to be mixed with the progress bar
                        string.`,"bag record":`usage: ros2 bag record [-h] [-o OUTPUT] [-s {sqlite3,mcap}]
                       [--topics Topic [Topic ...]]
                       [--static-topics-path STATIC_TOPICS_PATH]
                       [--services ServiceName [ServiceName ...]]
                       [--actions ActionName [ActionName ...]]
                       [--topic-types TopicType [TopicType ...]] [-a]
                       [--all-topics] [--all-services] [--all-actions]
                       [-e REGEX] [--exclude-regex EXCLUDE_REGEX]
                       [--exclude-topic-types ExcludeTopicTypes [ExcludeTopicTypes ...]]
                       [--exclude-topics Topic [Topic ...]]
                       [--exclude-services ServiceName [ServiceName ...]]
                       [--exclude-actions ActionName [ActionName ...]]
                       [--include-unpublished-topics]
                       [--include-hidden-topics] [--no-discovery]
                       [-p POLLING_INTERVAL] [--ignore-leaf-topics]
                       [--qos-profile-overrides-path QOS_PROFILE_OVERRIDES_PATH]
                       [-f {}] [-b MAX_BAG_SIZE] [-d MAX_BAG_DURATION]
                       [--max-bag-files MAX_BAG_FILES]
                       [--max-cache-size MAX_CACHE_SIZE]
                       [--max-cache-duration MAX_CACHE_DURATION]
                       [--disable-keyboard-controls] [--start-paused]
                       [--use-sim-time] [--node-name NODE_NAME]
                       [--custom-data [KEY=VALUE ...]] [--snapshot-mode]
                       [--repeat-transient-local Topic[=Depth] [Topic[=Depth] ...]]
                       [--repeat-all-transient-local [Depth]]
                       [--log-level {debug,info,warn,error,fatal}]
                       [--stats_max_publishing_rate STATS_MAX_PUBLISHING_RATE]
                       [--storage-config-file STORAGE_CONFIG_FILE]
                       [--storage-preset-profile {none,fastwrite,zstd_fast,zstd_small}]
                       [--compression-queue-size COMPRESSION_QUEUE_SIZE]
                       [--compression-threads COMPRESSION_THREADS]
                       [--compression-threads-priority COMPRESSION_THREADS_PRIORITY]
                       [--compression-mode {none,file,message}]
                       [--compression-format {zstd}]

Record ROS data to a bag

options:
  -h, --help            show this help message and exit
  -o, --output OUTPUT   Destination of the bagfile to create, defaults to a
                        timestamped folder in the current directory.
  -s, --storage {sqlite3,mcap}
                        Storage identifier to be used, defaults to 'mcap'.
  --topics Topic [Topic ...]
                        Space-delimited list of topics to record.
  --static-topics-path STATIC_TOPICS_PATH
                        Path to a YAML file with statically defined topic
                        names and types.Recorder will expect a YAML file in
                        the following format:
                        static_topics_and_types_list:
                        - [/topic_name1, topic_type1]
                        - [/topic_name2, topic_type2]
                        - [/topic_name3, topic_type3]
  --services ServiceName [ServiceName ...]
                        Space-delimited list of services to record.
  --actions ActionName [ActionName ...]
                        Space-delimited list of actions to record.
  --topic-types TopicType [TopicType ...]
                        Space-delimited list of topic types to record.
  -a, --all             Record all topics, services and actions (Exclude
                        hidden topic).
  --all-topics          Record all topics (Exclude hidden topic).
  --all-services        Record all services via service event topics.
  --all-actions         Record all actions via internal topics and service
                        event topics.
  -e, --regex REGEX     Record only topics and services containing provided
                        regular expression. Note: --all, --all-topics, --all-
                        services or --all-actions will override --regex.
  --exclude-regex EXCLUDE_REGEX
                        Exclude topics and services containing provided
                        regular expression. Works on top of --all, --all-
                        topics, --all-services, --all-actions, --topics,
                        --services, --actions or --regex.
  --exclude-topic-types ExcludeTopicTypes [ExcludeTopicTypes ...]
                        Space-delimited list of topic types not being
                        recorded. Works on top of --all, --all-topics,
                        --topics or --regex.
  --exclude-topics Topic [Topic ...]
                        Space-delimited list of topics not being recorded.
                        Works on top of --all, --all-topics, --topics or
                        --regex.
  --exclude-services ServiceName [ServiceName ...]
                        Space-delimited list of services not being recorded.
                        Works on top of --all, --all-services, --services or
                        --regex.
  --exclude-actions ActionName [ActionName ...]
                        Space-delimited list of actions not being recorded.
                        Works on top of --all, --all-actions, --actions or
                        --regex.
  --include-unpublished-topics
                        Discover and record topics which have no publisher.
                        Subscriptions on such topics will be made with default
                        QoS unless otherwise specified in a QoS overrides
                        file.
  --include-hidden-topics
                        Discover and record hidden topics as well. These are
                        topics used internally by ROS 2 implementation.
  --no-discovery        Disables topic auto discovery during recording: only
                        topics present at startup will be recorded.
  -p, --polling-interval POLLING_INTERVAL
                        Time in ms to wait between querying available topics
                        for recording. It has no effect if --no-discovery is
                        enabled.
  --ignore-leaf-topics  Ignore topics without a subscription.
  --qos-profile-overrides-path QOS_PROFILE_OVERRIDES_PATH
                        Path to a yaml file defining overrides of the QoS
                        profile for specific topics.
  -f, --serialization-format {}
                        The serialization format in which the messages are
                        saved, defaults to the rmw currently in use.
  -b, --max-bag-size MAX_BAG_SIZE
                        Maximum size in bytes before the bagfile will be
                        split. Default: 0, recording written in single bagfile
                        and splitting is disabled.
  -d, --max-bag-duration MAX_BAG_DURATION
                        Maximum duration in seconds before the bagfile will be
                        split. Default: 0, recording written in single bagfile
                        and splitting is disabled. If both splitting by size
                        and duration are enabled, the bag will split at
                        whichever threshold is reached first.
  --max-bag-files MAX_BAG_FILES
                        Maximum number of bag files to retain before deleting
                        the oldest bagfile (circular logging). Default: 0,
                        unlimited. Requires --max-bag-size or --max-bag-
                        duration to be set.
  --max-cache-size MAX_CACHE_SIZE
                        Maximum size (in bytes) of messages to hold in each
                        buffer of cache. Default: 104857600. The cache is
                        handled through double buffering, which means that in
                        pessimistic case up to twice the parameter value of
                        memory is needed. A rule of thumb is to cache an order
                        of magnitude corresponding to about one second of
                        total recorded data volume. If the value specified is
                        0, then every message is directly written to disk.
  --max-cache-duration MAX_CACHE_DURATION
                        Maximum cache duration in seconds.
                        Default: 0, indicates that buffering will be limited
                        by the --max-cache-size parameter only. If the value
                        is more than 0, the cache buffer will be limited by
                        both the series of messages duration and the maximum
                        cache size parameter.
                        To override the upper bound by total messages size,
                        the --max-cache-size parameter can be set to 0.
  --disable-keyboard-controls
                        disables keyboard controls for recorder
  --start-paused        Start the recorder in a paused state.
  --use-sim-time        Use simulation time for message timestamps by
                        subscribing to the /clock topic. Until first /clock
                        message is received, no messages will be written to
                        bag.
  --node-name NODE_NAME
                        Specify the recorder node name. Default is
                        rosbag2_recorder.
  --custom-data [KEY=VALUE ...]
                        Space-delimited list of key=value pairs. Store the
                        custom data in metadata under the
                        "rosbag2_bagfile_information/custom_data". The
                        key=value pair can appear more than once. The last
                        value will override the former ones.
  --snapshot-mode       Enable snapshot mode. Messages will not be written to
                        the bagfile until the "/rosbag2_recorder/snapshot"
                        service is called. e.g.
                        ros2 service call /rosbag2_recorder/snapshot
                        rosbag2_interfaces/Snapshot
  --repeat-transient-local Topic[=Depth] [Topic[=Depth] ...]
                        Space-delimited list of transient-local topics whose
                        last messages should be prepended on bag split and
                        snapshot writes. Format: <topic> or <topic>=<depth>.
                        Default depth is 1 when omitted.
  --repeat-all-transient-local [Depth]
                        Automatically detect all topics whose publishers offer
                        TRANSIENT_LOCAL durability QoS and retain the last
                        <depth> messages per topic, prepending them on bag
                        split and snapshot writes. Depth defaults to 1 when
                        omitted. Per-topic entries from --repeat-transient-
                        local take precedence over this default depth. 0
                        disables (default).
  --log-level {debug,info,warn,error,fatal}
                        Logging level.
  --stats_max_publishing_rate STATS_MAX_PUBLISHING_RATE
                        Maximum rate in times per second (Hz) at which the
                        statistics about lost messages will be published.
                        Default: 1.0. If set to 0, no statistics will be
                        published. The value must be greater than or equal to
                        0 and less than or equal to 1000.
  --storage-config-file STORAGE_CONFIG_FILE
                        Path to a yaml file defining storage specific
                        configurations. See mcap plugin documentation for the
                        format of this file.
  --storage-preset-profile {none,fastwrite,zstd_fast,zstd_small}
                        Select a preset configuration for storage plugin
                        "mcap". Settings in this profile can still be
                        overridden by other explicit options and --storage-
                        config-file. Profiles:
                        none: Default profile, no special settings.
                        fastwrite: Disables CRC and chunking for faster
                        writing.
                        zstd_fast: Use Zstd chunk compression on Fastest
                        level.
                        zstd_small: Use Zstd chunk compression on Slowest
                        level, for smallest file size.
  --compression-queue-size COMPRESSION_QUEUE_SIZE
                        Number of files or messages that may be queued for
                        compression before being dropped. Default is 1.
  --compression-threads COMPRESSION_THREADS
                        Number of files or messages that may be compressed in
                        parallel. Default is 0, which will be interpreted as
                        the number of CPU cores.
  --compression-threads-priority COMPRESSION_THREADS_PRIORITY
                        Compression threads scheduling priority.
                        For Windows the valid values are:
                        THREAD_PRIORITY_LOWEST=-2,
                        THREAD_PRIORITY_BELOW_NORMAL=-1 and
                        THREAD_PRIORITY_NORMAL=0. Please refer to
                        https://learn.microsoft.com/en-
                        us/windows/win32/api/processthreadsapi/nf-
                        processthreadsapi-setthreadpriority for details.
                        For POSIX compatible OSes this is the "nice" value.
                        The nice value range is -20 to +19 where -20 is
                        highest, 0 default and +19 is lowest. Please refer to
                        https://man7.org/linux/man-pages/man2/nice.2.html for
                        details.
                        Default is 0.
  --compression-mode {none,file,message}
                        Choose mode of compression for the storage. Default:
                        none.
  --compression-format {zstd}
                        Choose the compression format/algorithm. Has no effect
                        if no compression mode is chosen. Default: .`,"bag reindex":`usage: ros2 bag reindex [-h] [-s {mcap,sqlite3}] bag_path

Reconstruct metadata file for a bag

positional arguments:
  bag_path              Bag to open.

options:
  -h, --help            show this help message and exit
  -s, --storage {mcap,sqlite3}
                        Storage implementation of bag. By default attempts to
                        detect automatically - use this argument to override.`,component:`usage: ros2 component [-h]
                      Call \`ros2 component <command> -h\` for more detailed usage. ...

Various component related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  list        Output a list of running containers and components
  load        Load a component into a container node
  standalone  Run a component into its own standalone container node
  types       Output a list of components registered in the ament index
  unload      Unload a component from a container node

  Call \`ros2 component <command> -h\` for more detailed usage.`,"component list":`usage: ros2 component list [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                           [--containers-only] [--timeout N]
                           [container_node_name]

Output a list of running containers and components

positional arguments:
  container_node_name   Name of the container node to list components from

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --containers-only     List found containers nodes only
  --timeout N           Maximum time to wait for listing components in seconds
                        (default: 5.0)`,"component load":`usage: ros2 component load [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                           [-n NODE_NAME] [--node-namespace NODE_NAMESPACE]
                           [--log-level LOG_LEVEL] [-r REMAP_RULES]
                           [-p PARAMETERS] [-e EXTRA_ARGUMENTS] [-q]
                           [--timeout N]
                           container_node_name package_name plugin_name

Load a component into a container node

positional arguments:
  container_node_name   Container node name to load component into
  package_name          Name of the package where the component is to be found
  plugin_name           Type name of the component to be loaded

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  -n, --node-name NODE_NAME
                        Component node name
  --node-namespace NODE_NAMESPACE
                        Component node namespace
  --log-level LOG_LEVEL
                        Component node log level
  -r, --remap-rule REMAP_RULES
                        Component node remapping rules, in the 'from:=to' form
  -p, --parameter PARAMETERS
                        Component node parameters, in the 'name:=value' form
  -e, --extra-argument EXTRA_ARGUMENTS
                        Extra arguments for the container, in the
                        'name:=value' form
  -q, --quiet           Only print component unique IDs and names
  --timeout N           Maximum time to wait for loading component in seconds
                        (default: waits indefinitely)`,"component standalone":`usage: ros2 component standalone [-h] [--spin-time SPIN_TIME] [-s]
                                 [--no-daemon] [-n NODE_NAME]
                                 [--node-namespace NODE_NAMESPACE]
                                 [--log-level LOG_LEVEL] [-r REMAP_RULES]
                                 [-p PARAMETERS] [-e EXTRA_ARGUMENTS]
                                 [-c CONTAINER_NODE_NAME]
                                 package_name plugin_name

Run a component into its own standalone container node

positional arguments:
  package_name          Name of the package where the component is to be found
  plugin_name           Type name of the component to be loaded

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  -n, --node-name NODE_NAME
                        Component node name
  --node-namespace NODE_NAMESPACE
                        Component node namespace
  --log-level LOG_LEVEL
                        Component node log level
  -r, --remap-rule REMAP_RULES
                        Component node remapping rules, in the 'from:=to' form
  -p, --parameter PARAMETERS
                        Component node parameters, in the 'name:=value' form
  -e, --extra-argument EXTRA_ARGUMENTS
                        Extra arguments for the container, in the
                        'name:=value' form
  -c, --container-node-name CONTAINER_NODE_NAME
                        Name of the standalone container node to be run`,"component types":`usage: ros2 component types [-h] [package_name]

Output a list of components registered in the ament index

positional arguments:
  package_name  Package name to look for registered components in

options:
  -h, --help    show this help message and exit`,"component unload":`usage: ros2 component unload [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                             [-q] [--timeout N]
                             container_node_name
                             component_uid [component_uid ...]

Unload a component from a container node

positional arguments:
  container_node_name   Container node name to unload component from
  component_uid         Unique ID of the component to be unloaded

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  -q, --quiet           Only print component unique IDs
  --timeout N           Maximum time to wait for unloading component in
                        seconds (default: waits indefinitely)`,daemon:`usage: ros2 daemon [-h]
                   Call \`ros2 daemon <command> -h\` for more detailed usage. ...

Various daemon related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  start   Start the daemon if it isn't running
  status  Output the status of the daemon
  stop    Stop the daemon if it is running

  Call \`ros2 daemon <command> -h\` for more detailed usage.`,"daemon start":`usage: ros2 daemon start [-h] [--debug]

Start the daemon if it isn't running

options:
  -h, --help   show this help message and exit
  --debug, -d  Print debug messages`,"daemon status":`usage: ros2 daemon status [-h]

Output the status of the daemon

options:
  -h, --help  show this help message and exit`,"daemon stop":`usage: ros2 daemon stop [-h]

Stop the daemon if it is running

options:
  -h, --help  show this help message and exit`,interface:`usage: ros2 interface [-h]
                      Call \`ros2 interface <command> -h\` for more detailed usage. ...

Show information about ROS interfaces

options:
  -h, --help            show this help message and exit

Commands:
  list      List all interface types available
  package   Output a list of available interface types within one package
  packages  Output a list of packages that provide interfaces
  proto     Output an interface prototype
  show      Output the interface definition

  Call \`ros2 interface <command> -h\` for more detailed usage.`,"interface list":`usage: ros2 interface list [-h] [-m] [-s] [-a]

List all interface types available

options:
  -h, --help          show this help message and exit
  -m, --only-msgs     Print out only the message types
  -s, --only-srvs     Print out only the service types
  -a, --only-actions  Print out only the action types`,"interface package":`usage: ros2 interface package [-h] [-m] [-s] [-a] package_name

Output a list of available interface types within one package

positional arguments:
  package_name        Name of the ROS package (e.g. 'example_interfaces')

options:
  -h, --help          show this help message and exit
  -m, --only-msgs     Print out only the message types
  -s, --only-srvs     Print out only the service types
  -a, --only-actions  Print out only the action types`,"interface packages":`usage: ros2 interface packages [-h] [-m] [-s] [-a]

Output a list of packages that provide interfaces

options:
  -h, --help          show this help message and exit
  -m, --only-msgs     Only list packages that generate messages
  -s, --only-srvs     Only list packages that generate services
  -a, --only-actions  Only list packages that generate actions`,"interface proto":`usage: ros2 interface proto [-h] [--no-quotes] type

Output an interface prototype

positional arguments:
  type         Show an interface definition (e.g.
               'example_interfaces/msg/String')

options:
  -h, --help   show this help message and exit
  --no-quotes  if true output has no outer quotes.`,"interface show":`usage: ros2 interface show [-h] [--all-comments | --no-comments] [type]

Output the interface definition

positional arguments:
  type            Show an interface definition (e.g.
                  'example_interfaces/msg/String'). If not provided, an
                  interactive selection will be shown. Passing '-' reads the
                  argument from stdin (e.g. 'ros2 topic type /chatter | ros2
                  interface show -').

options:
  -h, --help      show this help message and exit
  --all-comments  Show all comments, including for nested interface
                  definitions
  --no-comments   Show no comments or whitespace`,lifecycle:`usage: ros2 lifecycle [-h]
                      Call \`ros2 lifecycle <command> -h\` for more detailed usage. ...

Various lifecycle related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  get    Get lifecycle state for one or more nodes
  list   Output a list of available transitions
  nodes  Output a list of nodes with lifecycle
  set    Trigger lifecycle state transition

  Call \`ros2 lifecycle <command> -h\` for more detailed usage.`,"lifecycle get":`usage: ros2 lifecycle get [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                          [--include-hidden-nodes] [--timeout N]
                          [node_name]

Get lifecycle state for one or more nodes

positional arguments:
  node_name             Name of the ROS node. If no name is provided, then get
                        the state for all nodes.

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden-nodes
                        Consider hidden nodes as well
  --timeout N           Maximum time to wait for response in seconds (default:
                        waits indefinitely)`,"lifecycle list":`usage: ros2 lifecycle list [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                           [--include-hidden-nodes] [-a] [--timeout N]
                           node_name

Output a list of available transitions

positional arguments:
  node_name             Name of the ROS node

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden-nodes
                        Consider hidden nodes as well
  -a, --all             Display all existing transitions
  --timeout N           Maximum time to wait for response in seconds (default:
                        waits indefinitely)`,"lifecycle nodes":`usage: ros2 lifecycle nodes [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                            [-a] [-c]

Output a list of nodes with lifecycle

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  -a, --all             Display all nodes even hidden ones
  -c, --count-nodes     Only display the number of nodes discovered`,"lifecycle set":`usage: ros2 lifecycle set [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                          [--include-hidden-nodes] [--timeout N]
                          node_name transition

Trigger lifecycle state transition

positional arguments:
  node_name             Name of the ROS node
  transition            The lifecycle transition

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden-nodes
                        Consider hidden nodes as well
  --timeout N           Maximum time to wait for response in seconds (default:
                        waits indefinitely)`,multicast:`usage: ros2 multicast [-h]
                      Call \`ros2 multicast <command> -h\` for more detailed usage. ...

Various multicast related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  receive  Receive a single UDP multicast packet
  send     Send a single UDP multicast packet

  Call \`ros2 multicast <command> -h\` for more detailed usage.`,"multicast receive":`usage: ros2 multicast receive [-h] [--group GROUP] [--port PORT]

Receive a single UDP multicast packet

options:
  -h, --help     show this help message and exit
  --group GROUP  The multicast group address
  --port PORT    The multicast port`,"multicast send":`usage: ros2 multicast send [-h] [--group GROUP] [--port PORT] [--ttl TTL]

Send a single UDP multicast packet

options:
  -h, --help     show this help message and exit
  --group GROUP  The multicast group address
  --port PORT    The multicast port
  --ttl TTL      The multicast TTL`,node:`usage: ros2 node [-h]
                 Call \`ros2 node <command> -h\` for more detailed usage. ...

Various node related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  info  Output information about a node
  list  Output a list of available nodes

  Call \`ros2 node <command> -h\` for more detailed usage.`,"node info":`usage: ros2 node info [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                      [--include-hidden]
                      [node_name]

Output information about a node

positional arguments:
  node_name             Fully qualified node name to request information. If
                        not provided, an interactive selection will be shown.

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden      Display hidden topics, services, and actions as well`,"node list":`usage: ros2 node list [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon] [-a]
                      [-c]

Output a list of available nodes

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  -a, --all             Display all nodes even hidden ones
  -c, --count-nodes     Only display the number of nodes discovered`,param:`usage: ros2 param [-h]
                  Call \`ros2 param <command> -h\` for more detailed usage. ...

Various param related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  delete    Delete parameter
  describe  Show descriptive information about declared parameters
  dump      Show all of the parameters of a node in a YAML file format
  get       Get parameter
  list      Output a list of available parameters
  load      Load parameter file for a node
  set       Set parameter

  Call \`ros2 param <command> -h\` for more detailed usage.`,"param delete":`usage: ros2 param delete [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                         [--include-hidden-nodes] [--timeout N]
                         [--service-timeout N]
                         node_name parameter_name

Delete parameter

positional arguments:
  node_name             Name of the ROS node
  parameter_name        Name of the parameter

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden-nodes
                        Consider hidden nodes as well
  --timeout N           Wait for N seconds until node becomes available
                        (default 1 sec)
  --service-timeout N   Maximum time to wait for service response in seconds
                        (default: waits indefinitely)`,"param describe":`usage: ros2 param describe [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                           [--include-hidden-nodes] [--timeout N]
                           [--service-timeout N]
                           node_name parameter_names [parameter_names ...]

Show descriptive information about declared parameters

positional arguments:
  node_name             Name of the ROS node
  parameter_names       Names of the parameters

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden-nodes
                        Consider hidden nodes as well
  --timeout N           Wait for N seconds until node becomes available
                        (default 1 sec)
  --service-timeout N   Maximum time to wait for service response in seconds
                        (default: waits indefinitely)`,"param dump":`usage: ros2 param dump [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                       [--include-hidden-nodes] [--timeout N]
                       [--service-timeout N]
                       node_name

Show all of the parameters of a node in a YAML file format

positional arguments:
  node_name             Name of the ROS node

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden-nodes
                        Consider hidden nodes as well
  --timeout N           Wait for N seconds until node becomes available
                        (default 1 sec)
  --service-timeout N   Maximum time to wait for service response in seconds
                        (default: waits indefinitely)`,"param get":`usage: ros2 param get [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                      [--include-hidden-nodes] [--hide-type] [--timeout N]
                      [--service-timeout N]
                      [node_name] [parameter_name ...]

Get parameter

positional arguments:
  node_name             Name of the ROS node (optional). If only one argument
                        is provided, it is treated as a parameter name to
                        query across all nodes.
  parameter_name        Name of the parameter(s) (optional). Multiple
                        parameter names can be specified when a node name is
                        given. If neither node nor parameter is provided,
                        interactive selection is used.

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden-nodes
                        Consider hidden nodes as well
  --hide-type           Hide the type information
  --timeout N           Wait for N seconds until node becomes available
                        (default 1 sec)
  --service-timeout N   Maximum time to wait for service response in seconds
                        (default: waits indefinitely)`,"param list":`usage: ros2 param list [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                       [--filter FILTER] [--include-hidden-nodes]
                       [--param-prefixes PARAM_PREFIXES [PARAM_PREFIXES ...]]
                       [--param-type] [--service-timeout N]
                       [node_name]

Output a list of available parameters

positional arguments:
  node_name             Name of the ROS node

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --filter FILTER       Only parameters matching the regex expression will be
                        showed. Supports \`re\` regex syntax.
  --include-hidden-nodes
                        Consider hidden nodes as well
  --param-prefixes PARAM_PREFIXES [PARAM_PREFIXES ...]
                        Only list parameters with the provided prefixes
  --param-type          Print parameter types with parameter names
  --service-timeout N   Maximum time to wait for service responses in seconds
                        (default: 5.0)`,"param load":`usage: ros2 param load [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                       [--include-hidden-nodes] [--no-use-wildcard]
                       [--timeout N] [--service-timeout N]
                       node_name parameter_file

Load parameter file for a node

positional arguments:
  node_name             Name of the ROS node
  parameter_file        Parameter file

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden-nodes
                        Consider hidden nodes as well
  --no-use-wildcard     Do not load parameters in the '/**' namespace into the
                        node
  --timeout N           Wait for N seconds until node becomes available
                        (default 1 sec)
  --service-timeout N   Maximum time to wait for service response in seconds
                        (default: waits indefinitely)`,"param set":`usage: ros2 param set [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                      [--include-hidden-nodes] [--atomic] [--timeout N]
                      [--service-timeout N]
                      node_name name value [name value ...]

Set parameter

positional arguments:
  node_name             Name of the ROS node
  name value            Parameter name and value pair(s): name value [name
                        value ...]. Provide one or more name/value pairs to
                        set multiple parameters at once.

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --include-hidden-nodes
                        Consider hidden nodes as well
  --atomic              Set all parameters atomically using the
                        SetParametersAtomically service. Either all parameters
                        are set successfully or none are changed.
  --timeout N           Wait for N seconds until node becomes available
                        (default 1 sec)
  --service-timeout N   Maximum time to wait for service response in seconds
                        (default: waits indefinitely)`,pkg:`usage: ros2 pkg [-h] Call \`ros2 pkg <command> -h\` for more detailed usage. ...

Various package related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  create       Create a new ROS 2 package
  executables  Output a list of package specific executables
  list         Output a list of available packages
  prefix       Output the prefix path of a package
  xml          Output the XML of the package manifest or a specific tag

  Call \`ros2 pkg <command> -h\` for more detailed usage.`,"pkg create":`usage: ros2 pkg create [-h] [--package-format {2,3}]
                       [--description DESCRIPTION] [--license LICENSE]
                       [--destination-directory DESTINATION_DIRECTORY]
                       [--build-type {cmake,ament_cmake,ament_cargo,ament_python}]
                       [--dependencies DEPENDENCIES [DEPENDENCIES ...]]
                       [--maintainer-email MAINTAINER_EMAIL]
                       [--maintainer-name MAINTAINER_NAME]
                       [--node-name NODE_NAME] [--library-name LIBRARY_NAME]
                       package_name

Create a new ROS 2 package

positional arguments:
  package_name          The package name

options:
  -h, --help            show this help message and exit
  --package-format, --package_format {2,3}
                        The package.xml format.
  --description DESCRIPTION
                        The description given in the package.xml
  --license LICENSE     The license attached to this package; this can be an
                        arbitrary string, but a LICENSE file will only be
                        generated if it is one of the supported licenses (pass
                        '?' to get a list)
  --destination-directory DESTINATION_DIRECTORY
                        Directory where to create the package directory
  --build-type {cmake,ament_cmake,ament_cargo,ament_python}
                        The build type to process the package with
  --dependencies DEPENDENCIES [DEPENDENCIES ...]
                        list of dependencies
  --maintainer-email MAINTAINER_EMAIL
                        email address of the maintainer of this package
  --maintainer-name MAINTAINER_NAME
                        name of the maintainer of this package
  --node-name NODE_NAME
                        name of the empty executable
  --library-name LIBRARY_NAME
                        name of the empty library`,"pkg executables":`usage: ros2 pkg executables [-h] [--full-path] [package_name]

Output a list of package specific executables

positional arguments:
  package_name  The package name

options:
  -h, --help    show this help message and exit
  --full-path   Show full path of each executable`,"pkg list":`usage: ros2 pkg list [-h]

Output a list of available packages

options:
  -h, --help  show this help message and exit`,"pkg prefix":`usage: ros2 pkg prefix [-h] [--share] package_name

Output the prefix path of a package

positional arguments:
  package_name  The package name

options:
  -h, --help    show this help message and exit
  --share       Show share directory for the package`,"pkg xml":`usage: ros2 pkg xml [-h] [-t TAG] package_name

Output the XML of the package manifest or a specific tag

positional arguments:
  package_name   The package name

options:
  -h, --help     show this help message and exit
  -t, --tag TAG  The XML tag to output (e.g. 'version')`,security:`usage: ros2 security [-h]
                     Call \`ros2 security <command> -h\` for more detailed usage. ...

Various security related sub-commands

options:
  -h, --help            show this help message and exit

Commands:
  create_enclave      Create enclave
  create_keystore     Create keystore
  create_permission   Create permission
  generate_artifacts  Generate keys and permission files from a list of identities and policy files
  generate_policy     Generate XML policy file from ROS graph data
  list_enclaves       List enclaves in keystore

  Call \`ros2 security <command> -h\` for more detailed usage.`,"security create_enclave":`usage: ros2 security create_enclave [-h] ROOT NAME

Create enclave

positional arguments:
  ROOT        root path of keystore
  NAME        enclave name

options:
  -h, --help  show this help message and exit`,"security create_keystore":`usage: ros2 security create_keystore [-h] ROOT

Create keystore

positional arguments:
  ROOT        root path of keystore

options:
  -h, --help  show this help message and exit`,"security create_permission":`usage: ros2 security create_permission [-h] ROOT NAME POLICY_FILE_PATH

Create permission

positional arguments:
  ROOT              root path of keystore
  NAME              key name, aka ROS enclave name
  POLICY_FILE_PATH  path of the policy xml file

options:
  -h, --help        show this help message and exit`,"security generate_artifacts":`usage: ros2 security generate_artifacts [-h] [-k KEYSTORE_ROOT_PATH]
                                        [-e [ENCLAVES ...]]
                                        [-p [POLICY_FILES ...]]

Generate keys and permission files from a list of identities and policy files

options:
  -h, --help            show this help message and exit
  -k, --keystore-root-path KEYSTORE_ROOT_PATH
                        root path of keystore
  -e, --enclaves [ENCLAVES ...]
                        list of identities, aka ROS security enclave names
  -p, --policy-files [POLICY_FILES ...]
                        list of policy xml file paths`,"security generate_policy":`usage: ros2 security generate_policy [-h] [--spin-time SPIN_TIME] [-s]
                                     [--no-daemon]
                                     POLICY_FILE_PATH

Generate XML policy file from ROS graph data

positional arguments:
  POLICY_FILE_PATH      path of the policy xml file

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon`,"security list_enclaves":`usage: ros2 security list_enclaves [-h] ROOT

List enclaves in keystore

positional arguments:
  ROOT        root path of keystore

options:
  -h, --help  show this help message and exit`,service:`usage: ros2 service [-h] [--include-hidden-services]
                    Call \`ros2 service <command> -h\` for more detailed usage. ...

Various service related sub-commands

options:
  -h, --help            show this help message and exit
  --include-hidden-services
                        Consider hidden services as well

Commands:
  call  Call a service
  echo  Echo a service
  find  Output a list of available services of a given type
  info  Print information about a service
  list  Output a list of available services
  type  Output a service's type

  Call \`ros2 service <command> -h\` for more detailed usage.`,"service call":`usage: ros2 service call [-h] [-r N] [--timeout N]
                         [--qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}]
                         [--qos-depth N]
                         [--qos-history {system_default,keep_last,keep_all,unknown}]
                         [--qos-reliability {system_default,reliable,best_effort,unknown,best_available}]
                         [--qos-durability {system_default,transient_local,volatile,unknown,best_available}]
                         [--qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}]
                         [--qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS]
                         service_name service_type [--stdin | values]

Call a service

positional arguments:
  service_name          Name of the ROS service to call to (e.g.
                        '/add_two_ints')
  service_type          Type of the ROS service (e.g. 'std_srvs/srv/Empty')
  values                Values to fill the service request with in YAML format
                        (e.g. '{a: 1, b: 2}'), otherwise the service request
                        will be published with default values

options:
  -h, --help            show this help message and exit
  --stdin               Read values from standard input
  -r, --rate N          Repeat the call at a specific rate in Hz
  --timeout N           Maximum time to wait for service response in seconds.
                        If not specified, waits indefinitely.
  --qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}
                        Quality of service preset profile to service client
                        with (default: services_default)
  --qos-depth N         Queue size setting to service client with (overrides
                        depth value of --qos-profile option, default: 10)
  --qos-history {system_default,keep_last,keep_all,unknown}
                        History of samples setting to service client with
                        (overrides history value of --qos-profile option,
                        default: keep_last)
  --qos-reliability {system_default,reliable,best_effort,unknown,best_available}
                        Quality of service reliability setting to service
                        client with (overrides reliability value of --qos-
                        profile option, default: reliable )
  --qos-durability {system_default,transient_local,volatile,unknown,best_available}
                        Quality of service durability setting to service
                        client with (overrides durability value of --qos-
                        profile option, default: volatile )
  --qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}
                        Quality of service liveliness setting to service
                        client with (overrides liveliness value of --qos-
                        profile option, default system_default)
  --qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS
                        Quality of service liveliness lease duration setting
                        to service client with (overrides liveliness lease
                        duration value of --qos-profile option, default: 0
                        nanoseconds)`,"service echo":`usage: ros2 service echo [-h] [--csv] [--full-length]
                         [--truncate-length TRUNCATE_LENGTH] [--no-arr]
                         [--no-str] [--flow-style]
                         [--qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}]
                         [--qos-depth N]
                         [--qos-history {system_default,keep_last,keep_all,unknown}]
                         [--qos-reliability {system_default,reliable,best_effort,unknown,best_available}]
                         [--qos-durability {system_default,transient_local,volatile,unknown,best_available}]
                         [--qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}]
                         [--qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS]
                         service_name [service_type]

Echo a service

positional arguments:
  service_name          Name of the ROS service to echo (e.g. '/add_two_ints')
  service_type          Type of the ROS service (e.g.
                        'example_interfaces/srv/AddTwoInts')

options:
  -h, --help            show this help message and exit
  --csv                 Output all recursive fields separated by commas (e.g.
                        for plotting).
  --full-length, -f     Output all elements for arrays, bytes, and string with
                        a length > '--truncate-length', by default they are
                        truncated after '--truncate-length' elements with
                        '...''
  --truncate-length, -l TRUNCATE_LENGTH
                        The length to truncate arrays, bytes, and string to
                        (default: 128)
  --no-arr              Don't print array fields of messages
  --no-str              Don't print string fields of messages
  --flow-style          Print collections in the block style (not available
                        with csv format)
  --qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}
                        Quality of service preset profile to service
                        introspection with (default: services_default)
  --qos-depth N         Queue size setting to service introspection with
                        (overrides depth value of --qos-profile option,
                        default: 10)
  --qos-history {system_default,keep_last,keep_all,unknown}
                        History of samples setting to service introspection
                        with (overrides history value of --qos-profile option,
                        default: keep_last)
  --qos-reliability {system_default,reliable,best_effort,unknown,best_available}
                        Quality of service reliability setting to service
                        introspection with (overrides reliability value of
                        --qos-profile option, default: reliable )
  --qos-durability {system_default,transient_local,volatile,unknown,best_available}
                        Quality of service durability setting to service
                        introspection with (overrides durability value of
                        --qos-profile option, default: volatile )
  --qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}
                        Quality of service liveliness setting to service
                        introspection with (overrides liveliness value of
                        --qos-profile option, default system_default)
  --qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS
                        Quality of service liveliness lease duration setting
                        to service introspection with (overrides liveliness
                        lease duration value of --qos-profile option, default:
                        0 nanoseconds)`,"service find":`usage: ros2 service find [-h] [-c] [--include-hidden-services] service_type

Output a list of available services of a given type

positional arguments:
  service_type          Name of the ROS service type to filter for (e.g.
                        'rcl_interfaces/srv/ListParameters')

options:
  -h, --help            show this help message and exit
  -c, --count-services  Only display the number of services discovered
  --include-hidden-services
                        Consider hidden services as well`,"service info":`usage: ros2 service info [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                         [--verbose]
                         service_name

Print information about a service

positional arguments:
  service_name          Name of the ROS service to get info (e.g.
                        '/add_two_ints')

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --verbose, -v         Prints detailed information like the node name, node
                        namespace, service type, service type hash, GUIDs, and
                        QoS Profiless of the clients and servers to this
                        service`,"service list":`usage: ros2 service list [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon] [-t]
                         [-c] [--include-hidden-services]

Output a list of available services

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  -t, --show-types      Additionally show the service type
  -c, --count-services  Only display the number of services discovered
  --include-hidden-services
                        Consider hidden services as well`,"service type":`usage: ros2 service type [-h] service_name

Output a service's type

positional arguments:
  service_name  Name of the ROS service to get type (e.g.
                '/talker/list_parameters')

options:
  -h, --help    show this help message and exit`,topic:`usage: ros2 topic [-h] [--include-hidden-topics]
                  Call \`ros2 topic <command> -h\` for more detailed usage. ...

Various topic related sub-commands

options:
  -h, --help            show this help message and exit
  --include-hidden-topics
                        Consider hidden topics as well

Commands:
  bw     Display bandwidth used by topic
  delay  Display delay of topic from timestamp in header
  echo   Output messages from a topic
  find   Output a list of available topics of a given type
  hz     Print the average receiving rate to screen
  info   Print information about a topic
  list   Output a list of available topics
  pub    Publish a message to a topic
  type   Print a topic's type

  Call \`ros2 topic <command> -h\` for more detailed usage.`,"topic bw":`usage: ros2 topic bw [-h] [--all]
                     [--qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}]
                     [--qos-depth N]
                     [--qos-history {system_default,keep_last,keep_all,unknown}]
                     [--qos-reliability {system_default,reliable,best_effort,unknown,best_available}]
                     [--qos-durability {system_default,transient_local,volatile,unknown,best_available}]
                     [--qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}]
                     [--qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS]
                     [--window WINDOW] [--spin-time SPIN_TIME] [-s]
                     [topic_name ...]

Display bandwidth used by topic.

note:
  This bandwidth reflects the receiving rate on subscription, which might be affected by platform resources and QoS configuration, and may not exactly match the publisher's bandwidth.

positional arguments:
  topic_name            Names of the ROS topics to monitor for bandwidth
                        utilization (e.g. '/chatter')

options:
  -h, --help            show this help message and exit
  --all, -a             subscribe to all available topics
  --qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}
                        Quality of service preset profile to subscribe with
                        (default: sensor_data)
  --qos-depth N         Queue size setting to subscribe with (overrides depth
                        value of --qos-profile option, default: 5)
  --qos-history {system_default,keep_last,keep_all,unknown}
                        History of samples setting to subscribe with
                        (overrides history value of --qos-profile option,
                        default: keep_last)
  --qos-reliability {system_default,reliable,best_effort,unknown,best_available}
                        Quality of service reliability setting to subscribe
                        with (overrides reliability value of --qos-profile
                        option, default: best_effort )
  --qos-durability {system_default,transient_local,volatile,unknown,best_available}
                        Quality of service durability setting to subscribe
                        with (overrides durability value of --qos-profile
                        option, default: volatile )
  --qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}
                        Quality of service liveliness setting to subscribe
                        with (overrides liveliness value of --qos-profile
                        option, default system_default)
  --qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS
                        Quality of service liveliness lease duration setting
                        to subscribe with (overrides liveliness lease duration
                        value of --qos-profile option, default: 0 nanoseconds)
  --window, -w WINDOW   maximum window size, in # of messages, for calculating
                        rate (default: 100)
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time`,"topic delay":`usage: ros2 topic delay [-h]
                        [--qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}]
                        [--qos-depth N]
                        [--qos-history {system_default,keep_last,keep_all,unknown}]
                        [--qos-reliability {system_default,reliable,best_effort,unknown,best_available}]
                        [--qos-durability {system_default,transient_local,volatile,unknown,best_available}]
                        [--qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}]
                        [--qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS]
                        [--window WINDOW_SIZE] [--spin-time SPIN_TIME] [-s]
                        topic_name

Display delay of topic from timestamp in header

positional arguments:
  topic_name            Topic name to calculate the delay for

options:
  -h, --help            show this help message and exit
  --qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}
                        Quality of service preset profile to subscribe with
                        (default: sensor_data)
  --qos-depth N         Queue size setting to subscribe with (overrides depth
                        value of --qos-profile option, default: 5)
  --qos-history {system_default,keep_last,keep_all,unknown}
                        History of samples setting to subscribe with
                        (overrides history value of --qos-profile option,
                        default: keep_last)
  --qos-reliability {system_default,reliable,best_effort,unknown,best_available}
                        Quality of service reliability setting to subscribe
                        with (overrides reliability value of --qos-profile
                        option, default: best_effort )
  --qos-durability {system_default,transient_local,volatile,unknown,best_available}
                        Quality of service durability setting to subscribe
                        with (overrides durability value of --qos-profile
                        option, default: volatile )
  --qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}
                        Quality of service liveliness setting to subscribe
                        with (overrides liveliness value of --qos-profile
                        option, default system_default)
  --qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS
                        Quality of service liveliness lease duration setting
                        to subscribe with (overrides liveliness lease duration
                        value of --qos-profile option, default: 0 nanoseconds)
  --window, -w WINDOW_SIZE
                        window size, in # of messages, for calculating rate,
                        string to (default: 10000)
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time`,"topic echo":`usage: ros2 topic echo [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                       [--qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}]
                       [--qos-depth N]
                       [--qos-history {system_default,keep_last,keep_all,unknown}]
                       [--qos-reliability {system_default,reliable,best_effort,unknown,best_available}]
                       [--qos-durability {system_default,transient_local,volatile,unknown,best_available}]
                       [--qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}]
                       [--qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS]
                       [--csv] [--field FIELD] [--full-length]
                       [--truncate-length TRUNCATE_LENGTH] [--no-arr]
                       [--no-str] [--flow-style] [--no-lost-messages] [--raw]
                       [--filter FILTER_EXPR] [--once] [--timeout N]
                       [--include-message-info] [--clear] [-n NODE_NAME]
                       [topic_name] [message_type]

Output messages from a topic

positional arguments:
  topic_name            Name of the ROS topic to listen to (e.g. '/chatter').
                        If not provided, an interactive selection will be
                        shown.
  message_type          Type of the ROS message (e.g. 'std_msgs/msg/String')

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}
                        Quality of service preset profile to subscribe with
                        (default: sensor_data)
  --qos-depth N         Queue size setting to subscribe with (overrides depth
                        value of --qos-profile option, default: 5)
  --qos-history {system_default,keep_last,keep_all,unknown}
                        History of samples setting to subscribe with
                        (overrides history value of --qos-profile option,
                        default: keep_last)
  --qos-reliability {system_default,reliable,best_effort,unknown,best_available}
                        Quality of service reliability setting to subscribe
                        with (overrides reliability value of --qos-profile
                        option, default: best_effort / compatible profile with
                        running endpoints)
  --qos-durability {system_default,transient_local,volatile,unknown,best_available}
                        Quality of service durability setting to subscribe
                        with (overrides durability value of --qos-profile
                        option, default: volatile / compatible profile with
                        running endpoints)
  --qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}
                        Quality of service liveliness setting to subscribe
                        with (overrides liveliness value of --qos-profile
                        option, default system_default)
  --qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS
                        Quality of service liveliness lease duration setting
                        to subscribe with (overrides liveliness lease duration
                        value of --qos-profile option, default: 0 nanoseconds)
  --csv                 Output all recursive fields separated by commas (e.g.
                        for plotting). If --include-message-info is also
                        passed, the following fields are prepended:
                        source_timestamp, received_timestamp,
                        publication_sequence_number,
                        reception_sequence_number.
  --field FIELD         Echo a selected field of a message. Use '.' to select
                        sub-fields. For example, to echo the position field of
                        a nav_msgs/msg/Odometry message: 'ros2 topic echo
                        /odom --field pose.pose.position'. Use the --field
                        option multiple times to echo multiple fields. If the
                        field is an array, use the syntax .[index] to select a
                        single element.
  --full-length, -f     Output all elements for arrays, bytes, and string with
                        a length > '--truncate-length', by default they are
                        truncated after '--truncate-length' elements with
                        '...''
  --truncate-length, -l TRUNCATE_LENGTH
                        The length to truncate arrays, bytes, and string to
                        (default: 128)
  --no-arr              Don't print array fields of messages
  --no-str              Don't print string fields of messages
  --flow-style          Print collections in the block style (not available
                        with csv format)
  --no-lost-messages    Don't report when a message is lost
  --raw                 Echo the raw binary representation
  --filter FILTER_EXPR  Python expression to filter messages that are printed.
                        Expression can use Python builtins as well as m (the
                        message).
  --once                Print the first message received and then exit.
  --timeout N           Set a timeout in seconds for waiting
  --include-message-info, -i
                        Shows the associated message info.
  --clear, -c           Clear screen before printing next message
  -n, --node-name NODE_NAME
                        The name of the echoing node; by default, will be a
                        hidden node name`,"topic find":`usage: ros2 topic find [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon] [-c]
                       [--include-hidden-topics]
                       topic_type

Output a list of available topics of a given type

positional arguments:
  topic_type            Name of the ROS topic type to filter for (e.g.
                        'std_msg/msg/String')

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  -c, --count-topics    Only display the number of topics discovered
  --include-hidden-topics
                        Consider hidden topics as well`,"topic hz":`usage: ros2 topic hz [-h] [--all]
                     [--qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}]
                     [--qos-depth N]
                     [--qos-history {system_default,keep_last,keep_all,unknown}]
                     [--qos-reliability {system_default,reliable,best_effort,unknown,best_available}]
                     [--qos-durability {system_default,transient_local,volatile,unknown,best_available}]
                     [--qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}]
                     [--qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS]
                     [--window WINDOW] [--filter EXPR] [--wall-time]
                     [--spin-time SPIN_TIME] [-s]
                     [topic_name ...]

Print the average receiving rate to screen.

note:
  This rate reflects the receiving rate on subscription, which might be affected by platform resources and QoS configuration, and may not exactly match the publisher's rate.

positional arguments:
  topic_name            Names of the ROS topic to listen to (e.g. '/chatter')

options:
  -h, --help            show this help message and exit
  --all, -a             subscribe to all available topics
  --qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}
                        Quality of service preset profile to subscribe with
                        (default: sensor_data)
  --qos-depth N         Queue size setting to subscribe with (overrides depth
                        value of --qos-profile option, default: 5)
  --qos-history {system_default,keep_last,keep_all,unknown}
                        History of samples setting to subscribe with
                        (overrides history value of --qos-profile option,
                        default: keep_last)
  --qos-reliability {system_default,reliable,best_effort,unknown,best_available}
                        Quality of service reliability setting to subscribe
                        with (overrides reliability value of --qos-profile
                        option, default: best_effort )
  --qos-durability {system_default,transient_local,volatile,unknown,best_available}
                        Quality of service durability setting to subscribe
                        with (overrides durability value of --qos-profile
                        option, default: volatile )
  --qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}
                        Quality of service liveliness setting to subscribe
                        with (overrides liveliness value of --qos-profile
                        option, default system_default)
  --qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS
                        Quality of service liveliness lease duration setting
                        to subscribe with (overrides liveliness lease duration
                        value of --qos-profile option, default: 0 nanoseconds)
  --window, -w WINDOW   window size, in # of messages, for calculating rate
                        (default: 10000)
  --filter EXPR         only measure messages matching the specified Python
                        expression
  --wall-time           calculates rate using wall time which can be helpful
                        when clock is not published during simulation
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time`,"topic info":`usage: ros2 topic info [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                       [--verbose]
                       [topic_name]

Print information about a topic

positional arguments:
  topic_name            Name of the ROS topic to get info (e.g. '/chatter').
                        If not provided, an interactive selection will be
                        shown.

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  --verbose, -v         Prints detailed information like the node name, node
                        namespace, topic type, topic type hash, GUID, and QoS
                        Profile of the publishers and subscribers to this
                        topic`,"topic list":`usage: ros2 topic list [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon] [-t]
                       [-c] [--include-hidden-topics] [-v]

Output a list of available topics

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon
  -t, --show-types      Additionally show the topic type
  -c, --count-topics    Only display the number of topics discovered
  --include-hidden-topics
                        Consider hidden topics as well
  -v, --verbose         List full details about each topic`,"topic pub":`usage: ros2 topic pub [-h] [-r N] [-p N] [-1 | -t TIMES]
                      [-w WAIT_MATCHING_SUBSCRIPTIONS]
                      [--max-wait-time-secs MAX_WAIT_TIME_SECS]
                      [--keep-alive N] [-n NODE_NAME]
                      [--qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}]
                      [--qos-depth N]
                      [--qos-history {system_default,keep_last,keep_all,unknown}]
                      [--qos-reliability {system_default,reliable,best_effort,unknown,best_available}]
                      [--qos-durability {system_default,transient_local,volatile,unknown,best_available}]
                      [--qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}]
                      [--qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS]
                      [--spin-time SPIN_TIME] [-s]
                      topic_name message_type [--stdin |
                      --yaml-file YAML_FILE | values]

Publish a message to a topic

positional arguments:
  topic_name            Name of the ROS topic to publish to (e.g. '/chatter')
  message_type          Type of the ROS message (e.g. 'std_msgs/String')
  values                Values to fill the message with in YAML format (e.g.
                        'data: Hello World'), otherwise the message will be
                        published with default values. You can use 'now'
                        placeholder to get the current time and 'auto'
                        placeholder to get a std_msgs.msg.Header with current
                        time and empty frame_id.

options:
  -h, --help            show this help message and exit
  --stdin               Read values from standard input
  --yaml-file YAML_FILE
                        YAML file that has message contents, e.g STDOUT from
                        ros2 topic echo <topic>
  -r, --rate N          Publishing rate in Hz (default: 1)
  -p, --print N         Only print every N-th published message (default: 1)
  -1, --once            Publish one message and exit
  -t, --times TIMES     Publish this number of times and then exit
  -w, --wait-matching-subscriptions WAIT_MATCHING_SUBSCRIPTIONS
                        Wait until finding the specified number of matching
                        subscriptions. Defaults to 1 when using "-1"/"--
                        once"/"--times", otherwise defaults to 0.
  --max-wait-time-secs MAX_WAIT_TIME_SECS
                        This sets the maximum wait time in seconds if --wait-
                        until-matching-subscriptions is set. By default, this
                        flag is not set meaning the subscriber will wait
                        endlessly.
  --keep-alive N        Keep publishing node alive for N seconds after the
                        last msg (default: 0.1)
  -n, --node-name NODE_NAME
                        Name of the created publishing node
  --qos-profile {unknown,default,system_default,sensor_data,services_default,parameters,parameter_events,action_status_default,best_available,rosout_default}
                        Quality of service preset profile to publish with
                        (default: default)
  --qos-depth N         Queue size setting to publish with (overrides depth
                        value of --qos-profile option, default: 10)
  --qos-history {system_default,keep_last,keep_all,unknown}
                        History of samples setting to publish with (overrides
                        history value of --qos-profile option, default:
                        keep_last)
  --qos-reliability {system_default,reliable,best_effort,unknown,best_available}
                        Quality of service reliability setting to publish with
                        (overrides reliability value of --qos-profile option,
                        default: reliable )
  --qos-durability {system_default,transient_local,volatile,unknown,best_available}
                        Quality of service durability setting to publish with
                        (overrides durability value of --qos-profile option,
                        default: volatile )
  --qos-liveliness {system_default,automatic,manual_by_topic,unknown,best_available}
                        Quality of service liveliness setting to publish with
                        (overrides liveliness value of --qos-profile option,
                        default system_default)
  --qos-liveliness-lease-duration-seconds QOS_LIVELINESS_LEASE_DURATION_SECONDS
                        Quality of service liveliness lease duration setting
                        to publish with (overrides liveliness lease duration
                        value of --qos-profile option, default: 0 nanoseconds)
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time`,"topic type":`usage: ros2 topic type [-h] [--spin-time SPIN_TIME] [-s] [--no-daemon]
                       [topic_name]

Print a topic's type

positional arguments:
  topic_name            Name of the ROS topic to get type (e.g. '/chatter').
                        If not provided, an interactive selection will be
                        shown.

options:
  -h, --help            show this help message and exit
  --spin-time SPIN_TIME
                        Spin time in seconds to wait for discovery (only
                        applies when not using an already running daemon)
  -s, --use-sim-time    Enable ROS simulation time
  --no-daemon           Do not spawn nor use an already running daemon`,run:`usage: ros2 run [-h] [--prefix PREFIX] [package_name] [executable_name] ...

Run a package specific executable

positional arguments:
  package_name     Name of the ROS package (optional, interactive selection if
                   not provided)
  executable_name  Name of the executable (optional, interactive selection if
                   not provided)
  argv             Pass arbitrary arguments to the executable

options:
  -h, --help       show this help message and exit
  --prefix PREFIX  Prefix command, which should go before the executable.
                   Command must be wrapped in quotes if it contains spaces
                   (e.g. --prefix 'gdb -ex run --args').`,launch:`usage: ros2 launch [-h] [-n] [-d] [-p | -s] [-a] [-f LOG_FILE_NAME]
                   [--launch-prefix LAUNCH_PREFIX]
                   [--launch-prefix-filter LAUNCH_PREFIX_FILTER]
                   package_name [launch_file_name] [launch_arguments ...]

Run a launch file

positional arguments:
  package_name          Name of the ROS package which contains the launch file
  launch_file_name      Name of the launch file
  launch_arguments      Arguments to the launch file; '<name>:=<value>' (for
                        duplicates, last one wins)

options:
  -h, --help            show this help message and exit
  -n, --noninteractive  Run the launch system non-interactively, with no
                        terminal associated
  -d, --debug           Put the launch system in debug mode, provides more
                        verbose output.
  -p, --print, --print-description
                        Print the launch description to the console without
                        launching it.
  -s, --show-args, --show-arguments
                        Show arguments that may be given to the launch file.
  -a, --show-all-subprocesses-output
                        Show all launched subprocesses' output by overriding
                        their output configuration using the
                        OVERRIDE_LAUNCH_PROCESS_OUTPUT envvar.
  -f, --log-file-name LOG_FILE_NAME
                        Name of the log file (postfixed with .log
                        automatically if not provided).
  --launch-prefix LAUNCH_PREFIX
                        Prefix command, which should go before all
                        executables. Command must be wrapped in quotes if it
                        contains spaces (e.g. --launch-prefix 'xterm -e gdb
                        -ex run --args').
  --launch-prefix-filter LAUNCH_PREFIX_FILTER
                        Regex pattern for filtering which executables the
                        --launch-prefix is applied to by matching the
                        executable name.`,doctor:`usage: ros2 doctor [-h] [--report | --report-failed] [--exclude-packages]
                   [--include-warnings]
                   Call \`ros2 doctor <command> -h\` for more detailed usage. ...

Check ROS setup and other potential issues

options:
  -h, --help            show this help message and exit
  --report, -r          Print all reports.
  --report-failed, -rf  Print reports of failed checks only.
  --exclude-packages, -ep
                        Exclude package checks or report.
  --include-warnings, -iw
                        Include warnings as failed checks. Warnings are
                        ignored by default.

Commands:
  hello  Check network connectivity between multiple hosts

  Call \`ros2 doctor <command> -h\` for more detailed usage.`,"!extension_points":`ros2action.verb: The extension point for 'action' verb extensions
ros2bag.verb: The extension point for 'bag' verb extensions
ros2cli.command: The extension point for 'command' extensions
ros2cli.daemon.verb: The extension point for 'daemon' verb extensions
ros2component.verb: The extension point for 'node' verb extensions
ros2doctor.verb: The extension point for 'doctor' verb extensions
ros2interface.verb: Extension point for 'interface' verb extensions
ros2lifecycle.verb: The extension point for 'lifecycle' verb extensions
ros2multicast.verb: The extension point for 'msg' verb extensions
ros2node.verb: The extension point for 'node' verb extensions
ros2param.verb: The extension point for 'param' verb extensions
ros2pkg.verb: The extension point for 'pkg' verb extensions
ros2plugin.verb: The extension point for 'plugin' verb extensions
ros2service.verb: The extension point for 'service' verb extensions
ros2topic.verb: The extension point for 'topic' verb extensions
sros2.verb: The extension point for 'security' verb extensions`,"!extensions":`ros2action.verb
  echo: Echo a action
  find: Find actions from type
  info: Print information about an action
  list: Output a list of action names
  send_goal: Send an action goal
  type: Print a action's type
ros2bag.verb
  burst: Burst data from a bag
  convert: Given an input bag, write out a new bag with different settings
  info: Print information about a bag to the screen
  list: Print information about available plugins to the screen
  play: Play back ROS data from a bag
  record: Record ROS data to a bag
  reindex: Reconstruct metadata file for a bag
ros2cli.command
  action: Various action related sub-commands
  bag: Various rosbag related sub-commands
  component: Various component related sub-commands
  daemon: Various daemon related sub-commands
  doctor: Check ROS setup and other potential issues
  extension_points: List extension points
  extensions: List extensions
  interface: Show information about ROS interfaces
  launch: Run a launch file
  lifecycle: Various lifecycle related sub-commands
  multicast: Various multicast related sub-commands
  node: Various node related sub-commands
  param: Various param related sub-commands
  pkg: Various package related sub-commands
  plugin: Various plugin related sub-commands
  run: Run a package specific executable
  security: Various security related sub-commands
  service: Various service related sub-commands
  topic: Various topic related sub-commands
  wtf: Use \`wtf\` as alias to \`doctor\`
ros2cli.daemon.verb
  start: Start the daemon if it isn't running
  status: Output the status of the daemon
  stop: Stop the daemon if it is running
ros2component.verb
  list: Output a list of running containers and components
  load: Load a component into a container node
  standalone: Run a component into its own standalone container node
  types: Output a list of components registered in the ament index
  unload: Unload a component from a container node
ros2doctor.verb
  hello: Check network connectivity between multiple hosts
ros2interface.verb
  list: List all interface types available
  package: Output a list of available interface types within one package
  packages: Output a list of packages that provide interfaces
  proto: Output an interface prototype
  show: Output the interface definition
ros2lifecycle.verb
  get: Get lifecycle state for one or more nodes
  list: Output a list of available transitions
  nodes: Output a list of nodes with lifecycle
  set: Trigger lifecycle state transition
ros2multicast.verb
  receive: Receive a single UDP multicast packet
  send: Send a single UDP multicast packet
ros2node.verb
  info: Output information about a node
  list: Output a list of available nodes
ros2param.verb
  delete: Delete parameter
  describe: Show descriptive information about declared parameters
  dump: Show all of the parameters of a node in a YAML file format
  get: Get parameter
  list: Output a list of available parameters
  load: Load parameter file for a node
  set: Set parameter
ros2pkg.verb
  create: Create a new ROS 2 package
  executables: Output a list of package specific executables
  list: Output a list of available packages
  prefix: Output the prefix path of a package
  xml: Output the XML of the package manifest or a specific tag
ros2plugin.verb
  list: Output a list of plugins
ros2service.verb
  call: Call a service
  echo: Echo a service
  find: Output a list of available services of a given type
  info: Print information about a service
  list: Output a list of available services
  type: Output a service's type
ros2topic.verb
  bw: Display bandwidth used by topic
  delay: Display delay of topic from timestamp in header
  echo: Output messages from a topic
  find: Output a list of available topics of a given type
  hz: Print the average receiving rate to screen
  info: Print information about a topic
  list: Output a list of available topics
  pub: Publish a message to a topic
  type: Print a topic's type
sros2.verb
  create_enclave: Create enclave
  create_keystore: Create keystore
  create_permission: Create permission
  generate_artifacts: Generate keys and permission files from a list of identities and policy files
  generate_policy: Generate XML policy file from ROS graph data
  list_enclaves: List enclaves in keystore`,colcon:`usage: colcon [-h] [--log-base LOG_BASE] [--log-level LOG_LEVEL]
              {build,extension-points,extensions,graph,info,list,metadata,mixin,test,test-result,version-check} ...

options:
  -h, --help            show this help message and exit
  --log-base LOG_BASE   The base path for all log directories (default:
                        \`./log\`, to disable: \`/dev/null\`)
  --log-level LOG_LEVEL
                        Set log level for the console output, either by
                        numeric or string value (default: \`warning\`)

colcon verbs:
  build                 Build a set of packages
  extension-points      List extension points
  extensions            List extensions
  graph                 Generate a visual representation of the dependency graph
  info                  Package information
  list                  List packages, optionally in topological ordering
  metadata              Manage metadata of packages
  mixin                 Manage CLI mixins
  test                  Test a set of packages
  test-result           Show the test results generated when testing a set of
                        packages
  version-check         Compare local package versions with PyPI

  {build,extension-points,extensions,graph,info,list,metadata,mixin,test,test-result,version-check}
                        call \`colcon VERB -h\` for specific help

Environment variables:
  CMAKE_COMMAND         The full path to the CMake executable
  COLCON_ALL_SHELLS     Flag to enable all shell extensions
  COLCON_COMPLETION_LOGFILE
                        Set the logfile for completion time
  COLCON_DEFAULTS_FILE  Set path to the yaml file containing the default values
                        for the command line arguments (default:
                        $COLCON_HOME/defaults.yaml)
  COLCON_DEFAULT_EXECUTOR
                        Select the default executor extension
  COLCON_DEFAULT_OUTPUT_STYLE
                        Select the default output style extension
  COLCON_EXTENSION_BLOCKLIST
                        Block extensions which should not be used
  COLCON_HOME           Set the configuration directory (default: \`~/.colcon\`)
  COLCON_LOG_LEVEL      Set the log level (debug|10, info|20, warn|30,
                        error|40, critical|50, or any other positive numeric
                        value)
  COLCON_MIXIN_PATH     Provide additional directories to look for mixin files.
                        Separate individual directories with colons.
  COLCON_WARNINGS       Set the warnings filter similar to \`PYTHONWARNINGS\`
                        except that the module entry is implicitly set to
                        \`colcon.*\`
  CTEST_COMMAND         The full path to the CTest executable
  POWERSHELL_COMMAND    The full path to the PowerShell executable

For more help and usage tips, see https://colcon.readthedocs.io`,"colcon build":`usage: colcon build [-h] [--build-base BUILD_BASE]
                    [--install-base INSTALL_BASE] [--merge-install]
                    [--symlink-install] [--test-result-base TEST_RESULT_BASE]
                    [--continue-on-error] [--executor {parallel,sequential}]
                    [--parallel-workers NUMBER]
                    [--event-handlers [name1+ [name2- ...]]]
                    [--ignore-user-meta] [--metas [PATH ...]]
                    [--base-paths [PATH ...]]
                    [--packages-ignore [PKG_NAME ...]]
                    [--packages-ignore-regex [PATTERN ...]]
                    [--paths [PATH ...]] [--packages-up-to [PKG_NAME ...]]
                    [--packages-up-to-regex [PATTERN ...]]
                    [--packages-above [PKG_NAME ...]]
                    [--packages-above-and-dependencies [PKG_NAME ...]]
                    [--packages-above-depth DEPTH [PKG_NAME ...]]
                    [--packages-select-by-dep [PKG_NAME ...]]
                    [--packages-skip-by-dep [PKG_NAME ...]]
                    [--packages-skip-up-to [PKG_NAME ...]]
                    [--packages-select-build-failed |
                    --packages-skip-build-finished |
                    --packages-select-test-failures |
                    --packages-skip-test-passed]
                    [--packages-select [PKG_NAME ...]]
                    [--packages-skip [PKG_NAME ...]]
                    [--packages-select-regex [PATTERN ...]]
                    [--packages-skip-regex [PATTERN ...]]
                    [--packages-start PKG_NAME] [--packages-end PKG_NAME]
                    [--cmake-args [* ...]] [--cmake-target CMAKE_TARGET]
                    [--cmake-target-skip-unavailable] [--cmake-clean-cache]
                    [--cmake-clean-first] [--cmake-force-configure]
                    [--ament-cmake-args [* ...]] [--catkin-cmake-args [* ...]]
                    [--catkin-skip-building-tests] [--mixin-files [FILE ...]]
                    [--mixin [mixin1 [mixin2 ...]]]

Build a set of packages.

options:
  -h, --help            show this help message and exit
  --build-base BUILD_BASE
                        The base path for all build directories (default:
                        build)
  --install-base INSTALL_BASE
                        The base path for all install prefixes (default:
                        install)
  --merge-install       Merge all install prefixes into a single location
  --symlink-install     Use symlinks instead of copying files where possible
  --test-result-base TEST_RESULT_BASE
                        The base path for all test results (default: same as
                        \`--build-base\`)
  --continue-on-error   Continue other packages when a package fails to build
                        (packages recursively depending on the failed package
                        are skipped)

Executor arguments:
  --executor {parallel,sequential}
                        The executor to process all packages (default:
                        parallel)
                        * parallel: Process multiple packages in parallel
                        * sequential: Process one package at a time
  --parallel-workers NUMBER
                        The maximum number of packages to process in parallel,
                        or '0' for no limit (default: 2)

Event handler arguments:
  --event-handlers [name1+ [name2- ...]]
                        Enable (+) or disable (-) event handlers (default:
                        compile_commands+ console_cohesion- console_direct-
                        console_package_list- console_start_end+
                        console_stderr+ desktop_notification+ event_log+ log+
                        log_command+ parallel_status+ status+ store_result+
                        summary+ terminal_title-)
                        * compile_commands: Generate a \`compile_commands.json\`
                        file for the whole workspace
                        * console_cohesion: Pass task output at once to stdout
                        * console_direct: Pass output directly to stdout/err
                        * console_package_list: Output list of queued job
                        names
                        * console_start_end: Output task name on start/end
                        * console_stderr: Output all stderr of a task at once
                        * desktop_notification: Desktop notification of the
                        summary
                        * event_log: Log all events to a global log file
                        * log: Output task specific log files
                        * log_command: Log a 'debug' message for each command
                        * parallel_status: Periodically print a reminder of
                        the currently executing jobs
                        * status: Continuously update a status line
                        * store_result: Persist the result of a job in a file
                        in its build directory
                        * summary: Output summary of all tasks
                        * terminal_title: Show status in the terminal title

Discovery arguments:
  --ignore-user-meta    Ignore \`*.meta\` files in the user config directory
                        \`/home/kit/.colcon/metadata\`
  --metas [PATH ...]    The directories containing a \`colcon.meta\` file or
                        paths to arbitrary files containing the same meta
                        information (default: ./colcon.meta)
  --base-paths [PATH ...]
                        The base paths to recursively crawl for packages
                        (default: .)
  --packages-ignore [PKG_NAME ...]
                        Ignore packages as if they were not discovered
  --packages-ignore-regex [PATTERN ...]
                        Ignore packages where any of the patterns match the
                        package name
  --paths [PATH ...]    The paths to check for a package. Use shell wildcards
                        (e.g. \`src/*\`) to select all direct subdirectories

Package selection arguments:
  --packages-up-to [PKG_NAME ...]
                        Only process a subset of packages and their recursive
                        dependencies
  --packages-up-to-regex [PATTERN ...]
                        Only process a subset of packages and their recursive
                        dependencies, where any of the patterns match the
                        package name
  --packages-above [PKG_NAME ...]
                        Only process a subset of packages and packages which
                        recursively depend on them
  --packages-above-and-dependencies [PKG_NAME ...]
                        Only process a subset of packages and packages which
                        recursively depend on them including all their
                        recursive dependencies
  --packages-above-depth DEPTH [PKG_NAME ...]
                        Only process a subset of packages and packages which
                        recursively depend on them up to a given depth
  --packages-select-by-dep [PKG_NAME ...]
                        Only process packages which (recursively) depend on
                        this
  --packages-skip-by-dep [PKG_NAME ...]
                        Skip packages which (recursively) depend on this
  --packages-skip-up-to [PKG_NAME ...]
                        Skip a subset of packages and their recursive
                        dependencies
  --packages-select-build-failed
                        Only process a subset of packages which have failed to
                        build previously (aborted packages are not considered
                        errors)
  --packages-skip-build-finished
                        Skip a set of packages which have finished to build
                        previously
  --packages-select-test-failures
                        Only process a subset of packages which had test
                        failures previously
  --packages-skip-test-passed
                        Skip a set of packages which had no test failures
                        previously
  --packages-select [PKG_NAME ...]
                        Only process a subset of packages
  --packages-skip [PKG_NAME ...]
                        Skip a set of packages
  --packages-select-regex [PATTERN ...]
                        Only process a subset of packages where any of the
                        patterns match the package name
  --packages-skip-regex [PATTERN ...]
                        Skip a set of packages where any of the patterns match
                        the package name
  --packages-start PKG_NAME
                        Skip packages before this in flat topological ordering
  --packages-end PKG_NAME
                        Skip packages after this in flat topological ordering

Arguments for 'cmake' packages:
  --cmake-args [* ...]  Pass arguments to CMake projects. Arguments matching
                        other options must be prefixed by a space,
                        e.g. --cmake-args " --help" (stdout might not be shown
                        by default, e.g. add \`--event-handlers
                        console_cohesion+\`)
  --cmake-target CMAKE_TARGET
                        Build a specific target instead of the default target
  --cmake-target-skip-unavailable
                        Skip building packages which don't have the target
                        passed to --cmake-target
  --cmake-clean-cache   Remove CMake cache before the build (implicitly
                        forcing CMake configure step)
  --cmake-clean-first   Build target 'clean' first, then build (to only clean
                        use '--cmake-target clean')
  --cmake-force-configure
                        Force CMake configure step

Arguments for 'ros.ament_cmake' packages:
  --ament-cmake-args [* ...]
                        Pass arguments to 'ament_cmake' packages. Arguments
                        matching other options must be prefixed by a space

Arguments for 'ros.catkin' packages:
  --catkin-cmake-args [* ...]
                        Pass arguments to 'catkin' packages. Arguments
                        matching other options must be prefixed by a space
  --catkin-skip-building-tests
                        By default the 'tests' target of 'catkin' packages is
                        invoked. If running 'colcon test' later isn't intended
                        this can be skipped

Mixin predefined sets of command line parameters:
  --mixin-files [FILE ...]
                        Additional files providing mixins
  --mixin [mixin1 [mixin2 ...]]
                        No mixins are available for this verb`};export{e as HELP};
