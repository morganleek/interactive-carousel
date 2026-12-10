import { registerBlockType } from '@wordpress/blocks';

import './style.scss';
import metadata from './block.json';
import arrowEdit from '../arrow-edit';

registerBlockType( metadata.name, { edit: arrowEdit( 'previous' ) } );
